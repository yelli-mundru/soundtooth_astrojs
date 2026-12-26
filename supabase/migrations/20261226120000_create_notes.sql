-- Create notes table for Astro SSR + Supabase Auth lab
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 160),
  body text not null default '',
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

-- Indexes for fast SSR lookups
create index if not exists notes_user_created_idx
  on public.notes (user_id, created_at desc);

create index if not exists notes_public_created_idx
  on public.notes (is_public, created_at desc)
  where is_public = true;

-- Enable Row Level Security (mandatory — deny by default)
alter table public.notes enable row level security;

-- 1. Anyone (logged out or logged in) can read public notes (powers /lab/live)
create policy "Public notes are readable by everyone"
  on public.notes
  for select
  to anon, authenticated
  using (is_public = true);

-- 2. Logged-in users can read their own private notes (powers /dashboard)
create policy "Users can read their own notes"
  on public.notes
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 3. Logged-in users can only insert notes owned by themselves
create policy "Users can insert their own notes"
  on public.notes
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- 4. Logged-in users can only update their own notes
create policy "Users can update their own notes"
  on public.notes
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 5. Logged-in users can only delete their own notes
create policy "Users can delete their own notes"
  on public.notes
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
