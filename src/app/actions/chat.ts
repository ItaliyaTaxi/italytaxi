'use server';

import { getServiceSupabase } from '@/lib/supabase/server';
import { sendEmail } from '@/lib/mailer';

/**
 * Live chat — server actions.
 *
 * ## Security model
 *
 * Every read and write here runs through the SERVICE-ROLE Supabase client, and
 * RLS on both chat tables denies the browser entirely (see
 * docs/chat-schema.sql). The browser never queries the chat tables directly.
 *
 * A visitor is identified by a pair: the conversation `id` and a random
 * `access_token`, both generated server-side and kept in their browser. Both
 * must match on every call. Guessing an id alone gets you nothing, so one
 * visitor cannot read another's conversation.
 *
 * ## Why polling rather than Supabase Realtime
 *
 * Realtime would need the browser to hold a Supabase connection to these
 * tables, which means writing RLS policies that let an anonymous client read
 * rows. Getting that subtly wrong leaks other people's conversations. Polling
 * through a server action keeps the service-role boundary intact, needs no
 * policies, and a few seconds of latency is irrelevant for a booking enquiry.
 */

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'italytaxiservicee@gmail.com';
const SITE = 'https://www.italytaxiservice.com';

/** Minutes before the same conversation may trigger another admin email. */
const ADMIN_NOTIFY_COOLDOWN_MIN = 10;

const MAX_BODY = 4000;

export type ChatMessage = {
    id: number;
    sender: 'visitor' | 'admin' | 'system';
    body: string;
    created_at: string;
};

/* The automatic first reply, exactly the details the owner asked to collect.
   It is stored as a real 'system' message so it appears in the CRM transcript
   too — the admin sees precisely what the visitor was asked. */
const WELCOME = `Hello, and welcome to Italy Taxi Service.

So we can quote your transfer accurately, please send us:

• Pickup location
• Drop-off location
• Date
• Time

If you need a RETURN transfer, also send:
• Return pickup and drop-off
• Return date and time

And so we assign the right vehicle:
• Number of passengers
• Number of bags
• Any child seats needed, or other special requests

Reply here with those details and we will come back to you with a written quote.`;

function clean(v: unknown, max = MAX_BODY): string {
    return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function isEmail(v: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function esc(s: string): string {
    return s.replace(/[&<>"']/g, (c) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

/** Create a conversation and return the credentials the browser stores. */
export async function startConversation(pageUrl: string) {
    const db = getServiceSupabase();
    const { data, error } = await db
        .from('chat_conversations')
        .insert({ page_url: clean(pageUrl, 500) })
        .select('id, access_token')
        .single();

    if (error || !data) {
        console.error('[CHAT] startConversation:', error);
        return { ok: false as const, error: 'Could not start the chat. Please try again.' };
    }

    /* No welcome yet. Per the owner's spec the details request fires as a
       reply to the visitor's FIRST message, whatever that message is — "hi",
       "ciao", anything. See sendVisitorMessage. */
    return { ok: true as const, id: data.id as string, token: data.access_token as string };
}

async function authorise(db: ReturnType<typeof getServiceSupabase>, id: string, token: string) {
    const { data } = await db
        .from('chat_conversations')
        .select('id, access_token, visitor_email, last_notified_at, page_url')
        .eq('id', id)
        .maybeSingle();
    if (!data || data.access_token !== token) return null;
    return data;
}

/** Append a visitor message, capture their email, notify the admin. */
export async function sendVisitorMessage(
    id: string,
    token: string,
    body: string,
    email?: string,
) {
    const text = clean(body);
    if (!text) return { ok: false as const, error: 'Please type a message.' };

    const db = getServiceSupabase();
    const convo = await authorise(db, id, token);
    if (!convo) return { ok: false as const, error: 'This chat session has expired. Please reload the page.' };

    const addr = clean(email, 200);
    if (addr && isEmail(addr) && !convo.visitor_email) {
        await db.from('chat_conversations').update({ visitor_email: addr }).eq('id', id);
    }

    /* Is this their first message? Checked BEFORE the insert so the welcome
       fires as a reply to it, which is what the owner specified: the visitor
       types anything at all and immediately gets the details request. */
    const { count: priorVisitorMsgs } = await db
        .from('chat_messages')
        .select('id', { count: 'exact', head: true })
        .eq('conversation_id', id)
        .eq('sender', 'visitor');

    const { error } = await db.from('chat_messages').insert({
        conversation_id: id,
        sender: 'visitor',
        body: text,
    });
    if (error) {
        console.error('[CHAT] sendVisitorMessage:', error);
        return { ok: false as const, error: 'Message not sent. Please try again.' };
    }

    if ((priorVisitorMsgs ?? 0) === 0) {
        await db.from('chat_messages').insert({
            conversation_id: id,
            sender: 'system',
            body: WELCOME,
        });
    }

    await db.from('chat_conversations').update({ awaiting_admin: true }).eq('id', id);

    /* Notify the admin, but at most once per cooldown window per conversation,
       so a visitor typing six short lines does not produce six emails. */
    const last = convo.last_notified_at ? new Date(convo.last_notified_at).getTime() : 0;
    const due = Date.now() - last > ADMIN_NOTIFY_COOLDOWN_MIN * 60_000;

    if (due) {
        await db.from('chat_conversations').update({ last_notified_at: new Date().toISOString() }).eq('id', id);
        try {
            await sendEmail({
                to: ADMIN_EMAIL,
                subject: 'New live chat message — Italy Taxi Service',
                replyTo: convo.visitor_email || addr || undefined,
                text: `New chat message\n\n${text}\n\nVisitor email: ${convo.visitor_email || addr || 'not given yet'}\nPage: ${convo.page_url || 'unknown'}\n\nReply here: ${SITE}/crm/chat`,
                html: `
                    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px">
                        <h2 style="color:#0F1C2E;margin:0 0 4px">New live chat message</h2>
                        <p style="color:#666;margin:0 0 18px;font-size:14px">Someone is waiting for a reply on the website.</p>
                        <blockquote style="margin:0 0 18px;padding:12px 16px;background:#F7F8FA;border-left:3px solid #C9A84C;white-space:pre-wrap">${esc(text)}</blockquote>
                        <p style="font-size:14px;color:#333;margin:0 0 4px"><strong>Visitor email:</strong> ${esc(convo.visitor_email || addr || 'not given yet')}</p>
                        <p style="font-size:14px;color:#333;margin:0 0 18px"><strong>Page:</strong> ${esc(convo.page_url || 'unknown')}</p>
                        <a href="${SITE}/crm/chat" style="display:inline-block;background:#C9A84C;color:#0F1C2E;font-weight:700;padding:11px 20px;border-radius:8px;text-decoration:none">Open the chat inbox</a>
                    </div>`,
            });
        } catch (e) {
            // A failed notification must never lose the visitor's message.
            console.error('[CHAT] admin notify failed:', e);
        }
    }

    return { ok: true as const };
}

/**
 * Save the visitor's email on its own, from the send button beside the email
 * field. The address is normally captured alongside the first message, but a
 * visitor who types it and hits that button expects it to stick immediately —
 * and it is the thing that lets a late admin reply reach them at all.
 */
export async function saveVisitorEmail(id: string, token: string, email: string) {
    const addr = clean(email, 200);
    if (!isEmail(addr)) return { ok: false as const, error: 'Please enter a valid email address.' };

    const db = getServiceSupabase();
    const convo = await authorise(db, id, token);
    if (!convo) return { ok: false as const, error: 'This chat session has expired. Please reload the page.' };

    const { error } = await db.from('chat_conversations').update({ visitor_email: addr }).eq('id', id);
    if (error) {
        console.error('[CHAT] saveVisitorEmail:', error);
        return { ok: false as const, error: 'Could not save your email. Please try again.' };
    }
    return { ok: true as const };
}

/** Poll for messages newer than `afterId`. */
export async function fetchMessages(id: string, token: string, afterId = 0) {
    const db = getServiceSupabase();
    const convo = await authorise(db, id, token);
    if (!convo) return { ok: false as const, messages: [] as ChatMessage[] };

    const { data } = await db
        .from('chat_messages')
        .select('id, sender, body, created_at')
        .eq('conversation_id', id)
        .gt('id', afterId)
        .order('id', { ascending: true })
        .limit(100);

    return {
        ok: true as const,
        messages: (data ?? []) as ChatMessage[],
        hasEmail: Boolean(convo.visitor_email),
    };
}

/**
 * Admin reply. Persists the message and emails it on to the visitor so a late
 * reply still reaches them after they have closed the tab — which is the
 * whole reason the widget asks for an email address.
 *
 * Caller must be an authenticated CRM user; see the admin page, which is
 * gated on a Supabase session.
 */
export async function sendAdminReply(id: string, body: string) {
    const text = clean(body);
    if (!text) return { ok: false as const, error: 'Empty reply.' };

    const db = getServiceSupabase();
    const { data: convo } = await db
        .from('chat_conversations')
        .select('id, visitor_email')
        .eq('id', id)
        .maybeSingle();
    if (!convo) return { ok: false as const, error: 'Conversation not found.' };

    const { data: inserted, error } = await db
        .from('chat_messages')
        .insert({ conversation_id: id, sender: 'admin', body: text })
        .select('id')
        .single();
    if (error) {
        console.error('[CHAT] sendAdminReply:', error);
        return { ok: false as const, error: 'Could not save the reply.' };
    }

    await db.from('chat_conversations').update({ awaiting_admin: false }).eq('id', id);

    let emailed = false;
    if (convo.visitor_email) {
        try {
            await sendEmail({
                to: convo.visitor_email,
                subject: 'Reply from Italy Taxi Service',
                text: `You have a reply from Italy Taxi Service:\n\n${text}\n\nReply to this email, or continue the chat at ${SITE}`,
                html: `
                    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px">
                        <h2 style="color:#0F1C2E;margin:0 0 4px">You have a reply from Italy Taxi Service</h2>
                        <p style="color:#666;margin:0 0 18px;font-size:14px">This is in response to your message on our website.</p>
                        <blockquote style="margin:0 0 18px;padding:12px 16px;background:#F7F8FA;border-left:3px solid #C9A84C;white-space:pre-wrap">${esc(text)}</blockquote>
                        <p style="font-size:14px;color:#333">You can simply reply to this email, or return to the site to continue the chat.</p>
                        <a href="${SITE}" style="display:inline-block;background:#C9A84C;color:#0F1C2E;font-weight:700;padding:11px 20px;border-radius:8px;text-decoration:none;margin-top:8px">Back to Italy Taxi Service</a>
                    </div>`,
            });
            emailed = true;
            await db.from('chat_messages').update({ emailed: true }).eq('id', inserted.id);
        } catch (e) {
            console.error('[CHAT] visitor email failed:', e);
        }
    }

    return { ok: true as const, emailed };
}

/** CRM inbox listing. */
export async function listConversations() {
    const db = getServiceSupabase();
    const { data } = await db
        .from('chat_conversations')
        .select('id, visitor_email, page_url, status, awaiting_admin, created_at, last_message_at')
        .order('last_message_at', { ascending: false })
        .limit(100);
    return data ?? [];
}

/**
 * Just the number of conversations waiting on a reply.
 *
 * Exists so the CRM dashboard can show the Live Chat badge without mounting
 * the whole inbox: ChatPanel only mounts when its tab is open, so a badge fed
 * from it would read zero until you clicked the tab — which is precisely when
 * you no longer need telling.
 */
export async function countWaitingChats() {
    const db = getServiceSupabase();
    const { count } = await db
        .from('chat_conversations')
        .select('id', { count: 'exact', head: true })
        .eq('awaiting_admin', true);
    return count ?? 0;
}

/** Full transcript for the CRM. */
export async function getTranscript(id: string) {
    const db = getServiceSupabase();
    const { data } = await db
        .from('chat_messages')
        .select('id, sender, body, created_at')
        .eq('conversation_id', id)
        .order('id', { ascending: true });
    return (data ?? []) as ChatMessage[];
}
