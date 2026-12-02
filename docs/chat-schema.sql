-- ============================================================================
-- LIVE CHAT — database schema
-- Run this once in the Supabase SQL editor (Dashboard → SQL Editor → New query).
-- Safe to re-run: every statement is idempotent.
-- ============================================================================

-- ─── 1. Conversations ───────────────────────────────────────────────────────
-- One row per visitor conversation. `access_token` is the visitor's bearer
-- credential: it is generated server-side, stored in their browser, and must
-- be presented to read or append to the conversation. Without it a visitor
-- cannot reach anyone else's chat even if they guess an id.
create table if not exists public.chat_conversations (
  id              uuid primary key default gen_random_uuid(),
  access_token    uuid not null default gen_random_uuid(),
  visitor_email   text,
  visitor_name    text,
  page_url        text,
  status          text not null default 'open'
                  check (status in ('open', 'closed')),
  -- set when the visitor sends, cleared when the admin replies; drives the
  -- unread badge in the CRM
  awaiting_admin  boolean not null default false,
  -- stops one visitor triggering unlimited admin notification emails
  last_notified_at timestamptz,
  created_at      timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create index if not exists chat_conversations_last_message_idx
  on public.chat_conversations (last_message_at desc);
create index if not exists chat_conversations_awaiting_idx
  on public.chat_conversations (awaiting_admin, last_message_at desc);

-- ─── 2. Messages ────────────────────────────────────────────────────────────
-- 'visitor' — typed by the website visitor
-- 'admin'   — typed by you in the CRM
-- 'system'  — the automatic welcome/details request
create table if not exists public.chat_messages (
  id              bigserial primary key,
  conversation_id uuid not null
                  references public.chat_conversations (id) on delete cascade,
  sender          text not null check (sender in ('visitor', 'admin', 'system')),
  body            text not null,
  -- true once the admin reply has been emailed on to the visitor
  emailed         boolean not null default false,
  created_at      timestamptz not null default now()
);

create index if not exists chat_messages_conversation_idx
  on public.chat_messages (conversation_id, id);

-- ─── 3. Row Level Security ──────────────────────────────────────────────────
-- RLS is ON and NO anon/authenticated policies are created, which denies all
-- browser access by design. Every read and write goes through a server action
-- using the service-role key, which bypasses RLS. That is deliberate: the
-- alternative (letting the browser query these tables directly) risks one
-- visitor reading another's conversation if a policy is ever written loosely.
alter table public.chat_conversations enable row level security;
alter table public.chat_messages      enable row level security;

-- ─── 4. Keep last_message_at current ────────────────────────────────────────
create or replace function public.touch_chat_conversation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.chat_conversations
     set last_message_at = now()
   where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists chat_messages_touch on public.chat_messages;
create trigger chat_messages_touch
  after insert on public.chat_messages
  for each row execute function public.touch_chat_conversation();
