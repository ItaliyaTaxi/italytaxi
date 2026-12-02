'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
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
 * Gated on a Supabase session, the same mechanism /crm/login already uses.
 * The chat tables themselves are unreachable from the browser (RLS denies
 * all), so every read and write goes through the server actions in
 * app/actions/chat.ts using the service-role key.
 *
 * Replying here does two things: it saves the message so it appears in the
 * visitor's widget within a few seconds, and it emails the reply to the
 * visitor if they gave an address — which is the point of asking for one.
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

export default function CrmChatPage() {
    const router = useRouter();
    const [authed, setAuthed] = useState<boolean | null>(null);
    const [convos, setConvos] = useState<Convo[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [transcript, setTranscript] = useState<ChatMessage[]>([]);
    const [draft, setDraft] = useState('');
    const [sending, setSending] = useState(false);
    const [note, setNote] = useState('');
    const scrollRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            if (!data.session) { router.replace('/crm/login'); setAuthed(false); }
            else setAuthed(true);
        });
    }, [router]);

    const loadConvos = useCallback(async () => {
        const rows = await listConversations();
        setConvos(rows as Convo[]);
    }, []);

    const loadTranscript = useCallback(async (id: string) => {
        const msgs = await getTranscript(id);
        setTranscript(msgs);
        requestAnimationFrame(() => {
            const el = scrollRef.current;
            if (el) el.scrollTop = el.scrollHeight;
        });
    }, []);

    /* Loading the inbox once the session is confirmed is exactly what an
       effect is for; the lint rule cannot tell this apart from a render loop.
       loadConvos is memoised and the dependency array is stable. */
    useEffect(() => {
        if (!authed) return;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void loadConvos();
    }, [authed, loadConvos]);

    useEffect(() => {
        if (!authed) return;
        const t = setInterval(() => {
            if (document.visibilityState !== 'visible') return;
            void loadConvos();
            if (activeId) void loadTranscript(activeId);
        }, REFRESH_MS);
        return () => clearInterval(t);
    }, [authed, activeId, loadConvos, loadTranscript]);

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

    if (authed === null) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
                <Loader2 className="w-6 h-6 animate-spin text-navy" />
            </div>
        );
    }
    if (!authed) return null;

    const active = convos.find((c) => c.id === activeId) || null;

    return (
        <div className="min-h-screen bg-[#F7F8FA] pt-28 pb-10 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-2xl font-bold text-navy">Live chat</h1>
                        <p className="text-gray-500 text-sm">
                            {convos.filter((c) => c.awaiting_admin).length} waiting for a reply
                        </p>
                    </div>
                    <button
                        onClick={() => void loadConvos()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold transition"
                    >
                        <RefreshCw className="w-4 h-4" /> Refresh
                    </button>
                </div>

                <div className="grid lg:grid-cols-[20rem_1fr] gap-5">
                    {/* Conversation list */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden max-h-[32rem] overflow-y-auto">
                        {convos.length === 0 && (
                            <p className="p-5 text-gray-500 text-sm">No conversations yet.</p>
                        )}
                        {convos.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => void openConvo(c.id)}
                                className={`w-full text-left px-4 py-3 border-b border-gray-100 hover:bg-[#F7F8FA] transition ${activeId === c.id ? 'bg-[#F7F8FA]' : ''}`}
                            >
                                <div className="flex items-center gap-2 mb-0.5">
                                    {c.awaiting_admin && <Circle className="w-2 h-2 fill-red-500 text-red-500 shrink-0" />}
                                    <span className="text-navy font-semibold text-[0.88rem] truncate">
                                        {c.visitor_email || 'No email given'}
                                    </span>
                                </div>
                                <p className="text-gray-400 text-[0.72rem] truncate">
                                    {new Date(c.last_message_at).toLocaleString()} · {c.page_url?.replace(/^https?:\/\/[^/]+/, '') || '/'}
                                </p>
                            </button>
                        ))}
                    </div>

                    {/* Transcript + reply */}
                    <div className="bg-white rounded-xl border border-gray-200 flex flex-col min-h-[32rem]">
                        {!active && (
                            <p className="m-auto text-gray-400 text-sm">Select a conversation.</p>
                        )}
                        {active && (
                            <>
                                <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-gold shrink-0" />
                                    <span className="text-navy font-semibold text-sm truncate">
                                        {active.visitor_email || 'No email given — replies cannot be emailed'}
                                    </span>
                                </div>

                                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F8FA]">
                                    {transcript.map((m) => (
                                        <div
                                            key={m.id}
                                            className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[0.86rem] leading-relaxed whitespace-pre-wrap ${m.sender === 'admin'
                                                ? 'ml-auto bg-navy text-white'
                                                : m.sender === 'visitor'
                                                    ? 'bg-white border border-gray-200 text-navy'
                                                    : 'bg-gold/10 border border-gold/30 text-navy'
                                                }`}
                                        >
                                            <span className="block text-[0.62rem] uppercase tracking-wider opacity-60 mb-1">
                                                {m.sender === 'system' ? 'auto-reply' : m.sender}
                                            </span>
                                            {m.body}
                                        </div>
                                    ))}
                                </div>

                                <form onSubmit={reply} className="border-t border-gray-200 p-3">
                                    {note && <p className="text-[0.78rem] text-gray-500 mb-2">{note}</p>}
                                    <div className="flex items-end gap-2">
                                        <textarea
                                            value={draft}
                                            onChange={(e) => setDraft(e.target.value)}
                                            rows={2}
                                            placeholder="Type your reply…"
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
        </div>
    );
}
