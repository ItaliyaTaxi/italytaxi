'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
    listConversations,
    getTranscript,
    sendAdminReply,
    type ChatMessage,
} from '@/app/actions/chat';
import { Loader2, Send, Mail, Circle, RefreshCw } from 'lucide-react';

/**
 * CRM → Live chat inbox.
 *
 * Extracted from the standalone /crm/chat route so it can also be a tab in
 * the main CRM dashboard. The standalone route still exists because the admin
 * notification email links straight to it — but nobody was ever going to find
 * it by guessing the URL, which is why it also belongs in the dashboard
 * alongside Bookings, Invoices and Drivers.
 *
 * The chat tables are unreachable from the browser (RLS denies all), so every
 * read and write goes through the server actions in app/actions/chat.ts using
 * the service-role key.
 *
 * Replying does two things: saves the message, so it appears in the visitor's
 * widget within a few seconds, and emails it to them if they left an address.
 *
 * `onUnreadChange` lets the dashboard show a badge without duplicating the
 * polling.
 */

type Convo = {
    id: string;
    visitor_email: string | null;
    page_url: string | null;
    status: string;
    awaiting_admin: boolean;
    created_at: string;
    last_message_at: string;
};

const REFRESH_MS = 10000;

export default function ChatPanel({
    onUnreadChange,
}: { onUnreadChange?: (n: number) => void } = {}) {
    const [convos, setConvos] = useState<Convo[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [transcript, setTranscript] = useState<ChatMessage[]>([]);
    const [draft, setDraft] = useState('');
    const [sending, setSending] = useState(false);
    const [loading, setLoading] = useState(true);
    const [note, setNote] = useState('');
    const scrollRef = useRef<HTMLDivElement | null>(null);
    /* Held in a ref so loadConvos does not need the callback in its dependency
       array (a parent passing an inline arrow would otherwise rebuild the
       polling interval on every render). Assigned in an effect, not during
       render — writing a ref while rendering is not safe under concurrent
       rendering. */
    const notifyRef = useRef(onUnreadChange);
    useEffect(() => { notifyRef.current = onUnreadChange; }, [onUnreadChange]);

    const loadConvos = useCallback(async () => {
        const rows = (await listConversations()) as Convo[];
        setConvos(rows);
        setLoading(false);
        notifyRef.current?.(rows.filter((c) => c.awaiting_admin).length);
    }, []);

    const loadTranscript = useCallback(async (id: string) => {
        const msgs = await getTranscript(id);
        setTranscript(msgs);
        requestAnimationFrame(() => {
            const el = scrollRef.current;
            if (el) el.scrollTop = el.scrollHeight;
        });
    }, []);

    /* Initial load. The lint rule objects to the state update this causes,
       but fetching the inbox once on mount is the ordinary use of an effect;
       loadConvos is memoised so this runs once. */
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void loadConvos();
    }, [loadConvos]);

    /* Refresh on a timer so an admin sitting on this tab sees new messages
       arrive without reloading. The lint rule flags the setState inside, but
       polling an external source is exactly what an effect is for, and the
       interval is cleaned up on unmount. */
    useEffect(() => {
        const t = setInterval(() => {
            if (document.visibilityState !== 'visible') return;
            void loadConvos();
            if (activeId) void loadTranscript(activeId);
        }, REFRESH_MS);
        return () => clearInterval(t);
    }, [activeId, loadConvos, loadTranscript]);

    async function openConvo(id: string) {
        setActiveId(id);
        setNote('');
        await loadTranscript(id);
    }

    async function reply(e: React.FormEvent) {
        e.preventDefault();
        if (!activeId || !draft.trim() || sending) return;
        setSending(true);
        const res = await sendAdminReply(activeId, draft.trim());
        setSending(false);
        if (!res.ok) { setNote(res.error); return; }
        setDraft('');
        setNote(res.emailed ? 'Sent, and emailed to the visitor.' : 'Sent. No email on file for this visitor.');
        await loadTranscript(activeId);
        await loadConvos();
    }

    const active = convos.find((c) => c.id === activeId) || null;
    const waiting = convos.filter((c) => c.awaiting_admin).length;

    return (
        <div className="bg-white rounded-[1.75rem] shadow-xl shadow-navy/10 border border-gray-100 overflow-hidden w-full">
            <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50 flex-wrap gap-3">
                <h3 className="text-sm font-bold text-navy flex items-center gap-2.5">
                    Live chat
                    {waiting > 0 && (
                        <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">
                            <Circle className="w-2 h-2 fill-red-500 text-red-500" />
                            {waiting} waiting
                        </span>
                    )}
                </h3>
                <button
                    onClick={() => void loadConvos()}
                    className="inline-flex items-center gap-2 text-xs font-bold text-navy hover:text-gold transition uppercase tracking-wider"
                >
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh
                </button>
            </div>

            <div className="grid lg:grid-cols-[18rem_1fr]">
                {/* Conversations */}
                <div className="border-r border-gray-100 max-h-[30rem] overflow-y-auto">
                    {loading && (
                        <p className="p-5 text-gray-400 text-sm flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" /> Loading…
                        </p>
                    )}
                    {!loading && convos.length === 0 && (
                        <p className="p-5 text-gray-500 text-sm">
                            No conversations yet. They appear here the moment a visitor sends their first message.
                        </p>
                    )}
                    {convos.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => void openConvo(c.id)}
                            className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition ${activeId === c.id ? 'bg-gray-50' : ''}`}
                        >
                            <div className="flex items-center gap-2 mb-0.5">
                                {c.awaiting_admin && <Circle className="w-2 h-2 fill-red-500 text-red-500 shrink-0" />}
                                <span className="text-navy font-semibold text-[0.85rem] truncate">
                                    {c.visitor_email || 'No email given'}
                                </span>
                            </div>
                            <p className="text-gray-400 text-[0.7rem] truncate">
                                {new Date(c.last_message_at).toLocaleString()} · {c.page_url?.replace(/^https?:\/\/[^/]+/, '') || '/'}
                            </p>
                        </button>
                    ))}
                </div>

                {/* Transcript + reply */}
                <div className="flex flex-col min-h-[30rem]">
                    {!active && (
                        <p className="m-auto text-gray-400 text-sm px-6 text-center">
                            Select a conversation to read it and reply.
                        </p>
                    )}
                    {active && (
                        <>
                            <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gold shrink-0" />
                                <span className="text-navy font-semibold text-sm truncate">
                                    {active.visitor_email || 'No email given — a reply cannot be emailed on'}
                                </span>
                            </div>

                            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F8FA] max-h-[22rem]">
                                {transcript.map((m) => (
                                    <div
                                        key={m.id}
                                        className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[0.85rem] leading-relaxed whitespace-pre-wrap ${m.sender === 'admin'
                                            ? 'ml-auto bg-navy text-white'
                                            : m.sender === 'visitor'
                                                ? 'bg-white border border-gray-200 text-navy'
                                                : 'bg-gold/10 border border-gold/30 text-navy'
                                            }`}
                                    >
                                        <span className="block text-[0.6rem] uppercase tracking-wider opacity-60 mb-1">
                                            {m.sender === 'system' ? 'auto-reply' : m.sender}
                                        </span>
                                        {m.body}
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={reply} className="border-t border-gray-100 p-3">
                                {note && <p className="text-[0.75rem] text-gray-500 mb-2">{note}</p>}
                                <div className="flex items-end gap-2">
                                    <textarea
                                        value={draft}
                                        onChange={(e) => setDraft(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void reply(e); }
                                        }}
                                        rows={2}
                                        placeholder="Type your reply… (Enter to send, Shift+Enter for a new line)"
                                        className="flex-1 resize-none rounded-lg border border-gray-200 bg-[#F7F8FA] px-3 py-2.5 text-base text-navy placeholder:text-gray-400 focus:outline-none focus:border-gold transition"
                                    />
                                    <button
                                        type="submit"
                                        disabled={sending || !draft.trim()}
                                        className="h-11 px-4 shrink-0 rounded-lg bg-gold text-navy font-bold flex items-center gap-2 disabled:opacity-40 hover:brightness-95 transition"
                                    >
                                        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                        Send
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
