'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Loader2, Check } from 'lucide-react';
import {
    startConversation,
    sendVisitorMessage,
    fetchMessages,
    saveVisitorEmail,
    type ChatMessage,
} from '@/app/actions/chat';

/**
 * LiveChat — the visitor-facing widget.
 *
 * Flow, as specified by the owner:
 *   1. Visitor opens the widget and types anything at all ("hi", "ciao", …).
 *   2. A welcome message immediately asks for pickup, drop-off, date, time,
 *      return leg, passengers, bags and any child seat or special request.
 *      That message is stored server-side as a 'system' message, so the CRM
 *      transcript shows exactly what the visitor was asked.
 *   3. The widget asks for an email address before the first send, so a late
 *      admin reply can still reach the visitor by email after they close the
 *      tab.
 *   4. Every visitor message notifies the admin by email (rate-limited).
 *   5. Admin replies appear here within a few seconds and are emailed on.
 *
 * Session credentials (conversation id + access token) live in localStorage,
 * so a returning visitor keeps their history on the same device. They are
 * generated server-side and are the only thing that grants access to a
 * conversation.
 *
 * Polling, not websockets: see the comment in app/actions/chat.ts. Polling
 * only runs while the panel is open, and backs off when the tab is hidden.
 *
 * Positioned bottom-RIGHT, in the slot the WhatsApp button used to occupy —
 * the owner replaced WhatsApp with live chat. The Trustpilot mark sits
 * directly above it (FloatingContact, bottom-24/md:bottom-28); the two are
 * spaced so they never overlap, so changing one means checking the other.
 * While the panel is open it is z-[95], above Trustpilot, so the button does
 * not punch through the chat window.
 */

/**
 * Any component anywhere can open the chat by calling this. Implemented as a
 * window event rather than shared state or prop drilling, because the things
 * that want to open the chat (the hero booking card, footer links, a CTA in
 * page copy) live all over the tree and have no relationship to this widget.
 */
export const OPEN_CHAT_EVENT = 'itx:open-chat';

/**
 * Fired on `window` whenever the panel opens or closes; `detail.open` is the
 * new state. The sticky mobile "Book now" bar listens for it and unmounts
 * itself while the chat is open.
 *
 * There is a CSS rule in globals.css that does the same thing via a
 * data-attribute on <body>, and it is still there as a backstop — but a
 * stylesheet rule has to win a cascade in whatever browser the visitor is
 * using, and on iOS Safari the bar was still landing on top of the chat's
 * message box. Unmounting the component is not something CSS can override.
 */
export const CHAT_STATE_EVENT = 'itx:chat-state';

export function openLiveChat() {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));
    }
}

const LS_ID = 'itx_chat_id';
const LS_TOKEN = 'itx_chat_token';
const POLL_MS = 6000;

export default function LiveChat() {
    const [open, setOpen] = useState(false);
    const [booting, setBooting] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [draft, setDraft] = useState('');
    const [email, setEmail] = useState('');
    const [needsEmail, setNeedsEmail] = useState(true);
    const [sending, setSending] = useState(false);
    const [savingEmail, setSavingEmail] = useState(false);
    const [error, setError] = useState('');
    const [unread, setUnread] = useState(0);

    const idRef = useRef<string | null>(null);
    const tokenRef = useRef<string | null>(null);
    const lastIdRef = useRef(0);
    const scrollRef = useRef<HTMLDivElement | null>(null);

    const scrollDown = useCallback(() => {
        requestAnimationFrame(() => {
            const el = scrollRef.current;
            if (el) el.scrollTop = el.scrollHeight;
        });
    }, []);

    /** Ensure we have a conversation, creating one on first use. */
    const ensureConversation = useCallback(async () => {
        if (idRef.current && tokenRef.current) return true;

        const savedId = localStorage.getItem(LS_ID);
        const savedToken = localStorage.getItem(LS_TOKEN);
        if (savedId && savedToken) {
            idRef.current = savedId;
            tokenRef.current = savedToken;
            return true;
        }

        setBooting(true);
        const res = await startConversation(window.location.href);
        setBooting(false);
        if (!res.ok) {
            setError(res.error);
            return false;
        }
        localStorage.setItem(LS_ID, res.id);
        localStorage.setItem(LS_TOKEN, res.token);
        idRef.current = res.id;
        tokenRef.current = res.token;
        return true;
    }, []);

    const poll = useCallback(async () => {
        if (!idRef.current || !tokenRef.current) return;
        const res = await fetchMessages(idRef.current, tokenRef.current, lastIdRef.current);
        if (!res.ok || res.messages.length === 0) return;

        lastIdRef.current = res.messages[res.messages.length - 1].id;
        setMessages((prev) => [...prev, ...res.messages]);
        if (res.hasEmail) setNeedsEmail(false);
        scrollDown();
    }, [scrollDown]);

    /* While the panel is open, hide the sticky mobile CTA: on mobile the panel
       is a bottom sheet and that bar would sit on top of the message box. */
    useEffect(() => {
        if (open) document.body.dataset.chatOpen = '1';
        else delete document.body.dataset.chatOpen;
        window.dispatchEvent(new CustomEvent(CHAT_STATE_EVENT, { detail: { open } }));
        return () => {
            delete document.body.dataset.chatOpen;
            window.dispatchEvent(new CustomEvent(CHAT_STATE_EVENT, { detail: { open: false } }));
        };
    }, [open]);

    /* Let anything on the page open the chat (see openLiveChat above). */
    useEffect(() => {
        const handler = () => setOpen(true);
        window.addEventListener(OPEN_CHAT_EVENT, handler);
        return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
    }, []);

    /* Load history when the panel opens. */
    useEffect(() => {
        if (!open) return;
        let cancelled = false;
        (async () => {
            const ready = await ensureConversation();
            if (!ready || cancelled) return;
            setUnread(0);
            await poll();
        })();
        return () => { cancelled = true; };
    }, [open, ensureConversation, poll]);

    /* Poll while open and visible. */
    useEffect(() => {
        if (!open) return;
        const t = setInterval(() => {
            if (document.visibilityState === 'visible') void poll();
        }, POLL_MS);
        return () => clearInterval(t);
    }, [open, poll]);

    /* Save the email on its own, from the button beside the field. The
       address is also picked up with the first message, but a visitor who
       types it and presses this expects it to stick there and then. */
    async function handleSaveEmail() {
        const addr = email.trim();
        if (!addr || savingEmail) return;
        const ready = await ensureConversation();
        if (!ready) return;
        setError('');
        setSavingEmail(true);
        const res = await saveVisitorEmail(idRef.current!, tokenRef.current!, addr);
        setSavingEmail(false);
        if (!res.ok) { setError(res.error); return; }
        setNeedsEmail(false);
    }

    async function handleSend(e: React.FormEvent) {
        e.preventDefault();
        const text = draft.trim();
        if (!text || sending) return;

        setError('');
        setSending(true);
        const ready = await ensureConversation();
        if (!ready) { setSending(false); return; }

        const res = await sendVisitorMessage(
            idRef.current!,
            tokenRef.current!,
            text,
            needsEmail ? email.trim() : undefined,
        );
        setSending(false);

        if (!res.ok) { setError(res.error); return; }

        setDraft('');
        if (needsEmail && email.trim()) setNeedsEmail(false);
        await poll();
    }

    return (
        <>
            {/* Launcher */}
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close chat' : 'Chat with us'}
                className="itx-chat-launcher fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[85] w-14 h-14 rounded-full bg-gold text-navy shadow-2xl shadow-black/30 flex items-center justify-center hover:brightness-95 active:scale-95 transition"
            >
                {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
                {!open && unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[0.65rem] font-bold flex items-center justify-center">
                        {unread}
                    </span>
                )}
            </button>

            {/* Panel */}
            {open && (
                <div className="fixed z-[95] bg-white shadow-2xl shadow-black/40 flex flex-col
                                inset-x-0 bottom-0 top-auto h-[85svh] rounded-t-2xl
                                sm:inset-auto sm:bottom-28 sm:right-5 md:right-8 sm:w-[23rem] sm:h-[32rem] sm:rounded-2xl">
                    <div className="bg-navy px-4 py-3 rounded-t-2xl flex items-start justify-between gap-3 shrink-0">
                        <div>
                            <p className="text-white font-semibold text-[0.95rem] leading-tight">Italy Taxi Service</p>
                            <p className="text-white/55 text-[0.72rem] mt-0.5">
                                Send your journey details and we will reply with a quote
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close chat"
                            className="text-white/60 hover:text-white transition shrink-0"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div ref={scrollRef} className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3 bg-[#F7F8FA]">
                        {booting && (
                            <p className="flex items-center gap-2 text-gray-500 text-sm">
                                <Loader2 className="w-4 h-4 animate-spin" /> Starting chat…
                            </p>
                        )}
                        {messages.map((m) => (
                            <div
                                key={m.id}
                                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[0.88rem] leading-relaxed whitespace-pre-wrap ${m.sender === 'visitor'
                                    ? 'ml-auto bg-navy text-white'
                                    : m.sender === 'admin'
                                        ? 'bg-white border border-gray-200 text-navy'
                                        : 'bg-gold/10 border border-gold/30 text-navy'
                                    }`}
                            >
                                {m.body}
                            </div>
                        ))}
                        {error && <p className="text-red-600 text-[0.82rem]">{error}</p>}
                    </div>

                    <form onSubmit={handleSend} className="border-t border-gray-200 p-3 space-y-2 bg-white shrink-0 rounded-b-2xl">
                        {needsEmail && (
                            <div className="flex items-center gap-2">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') { e.preventDefault(); void handleSaveEmail(); }
                                    }}
                                    placeholder="Your email, so we can reply if you leave"
                                    /* 16px: anything smaller makes iOS Safari zoom the page on focus. */
                                    className="flex-1 min-w-0 rounded-lg border border-gray-200 bg-[#F7F8FA] px-3 py-2.5 text-base text-navy placeholder:text-gray-400 focus:outline-none focus:border-gold transition"
                                />
                                <button
                                    type="button"
                                    onClick={handleSaveEmail}
                                    disabled={savingEmail || !email.trim()}
                                    aria-label="Save my email address"
                                    title="Save my email address"
                                    className="w-11 h-11 shrink-0 rounded-lg bg-navy text-gold flex items-center justify-center disabled:opacity-40 hover:brightness-110 transition"
                                >
                                    {savingEmail ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                </button>
                            </div>
                        )}
                        <div className="flex items-end gap-2">
                            <textarea
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void handleSend(e); }
                                }}
                                rows={1}
                                placeholder="Type your message…"
                                className="flex-1 resize-none rounded-lg border border-gray-200 bg-[#F7F8FA] px-3 py-2.5 text-base text-navy placeholder:text-gray-400 focus:outline-none focus:border-gold transition max-h-28"
                            />
                            <button
                                type="submit"
                                disabled={sending || !draft.trim()}
                                aria-label="Send message"
                                className="w-11 h-11 shrink-0 rounded-lg bg-gold text-navy flex items-center justify-center disabled:opacity-40 hover:brightness-95 transition"
                            >
                                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
