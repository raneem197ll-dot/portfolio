-- الصقيه في Supabase: SQL Editor ثم Run
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  project text not null check (project in ('waterguard','portfolio')),
  name text not null check (char_length(name) between 1 and 60),
  collab text not null check (char_length(collab) between 1 and 120),
  message text not null check (char_length(message) between 3 and 600),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.comments enable row level security;
drop policy if exists "read approved" on public.comments;
drop policy if exists "anyone can add" on public.comments;
create policy "read approved" on public.comments for select using (approved = true);
create policy "anyone can add" on public.comments for insert with check (approved = true);
-- لإخفاء تعليق لاحقاً: Table Editor ثم غيّري approved إلى false (أو احذفي الصف).
