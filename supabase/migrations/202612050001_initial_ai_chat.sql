-- Owner-scoped persistence for a general-purpose assistant.
-- This schema intentionally does not add offensive security tooling or remote execution.
create extension if not exists pgcrypto;

create table if not exists public.ai_chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.ai_chat_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null check (length(content) <= 30000),
  created_at timestamptz not null default now()
);

create index if not exists ai_chat_sessions_user_updated_idx
  on public.ai_chat_sessions(user_id, updated_at desc);
create index if not exists ai_chat_messages_session_created_idx
  on public.ai_chat_messages(session_id, created_at);

alter table public.ai_chat_sessions enable row level security;
alter table public.ai_chat_messages enable row level security;

create policy "Users can read their own AI sessions"
  on public.ai_chat_sessions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can create their own AI sessions"
  on public.ai_chat_sessions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own AI sessions"
  on public.ai_chat_sessions for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own AI sessions"
  on public.ai_chat_sessions for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can read their own AI messages"
  on public.ai_chat_messages for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can create their own AI messages"
  on public.ai_chat_messages for insert to authenticated
  with check (
    (select auth.uid()) = user_id and exists (
      select 1 from public.ai_chat_sessions s
      where s.id = session_id and s.user_id = (select auth.uid())
    )
  );
create policy "Users can delete their own AI messages"
  on public.ai_chat_messages for delete to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.ai_chat_sessions to authenticated;
grant select, insert, delete on public.ai_chat_messages to authenticated;
