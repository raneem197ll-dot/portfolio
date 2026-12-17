-- الصقيه في Supabase: SQL Editor ثم Run (يصلح لو شغّلتي النسخة القديمة قبل)
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  project text not null check (char_length(project) between 1 and 40),
  name text not null check (char_length(name) between 1 and 60),
  collab text not null default '' check (char_length(collab) <= 120),
  message text not null check (char_length(message) between 3 and 600),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.comments drop constraint if exists comments_project_check;
alter table public.comments add constraint comments_project_check check (char_length(project) between 1 and 40);
alter table public.comments alter column collab set default '';
alter table public.comments enable row level security;
drop policy if exists "read approved" on public.comments;
drop policy if exists "anyone can add" on public.comments;
create policy "read approved" on public.comments for select using (approved = true);
create policy "anyone can add" on public.comments for insert with check (approved = true);
