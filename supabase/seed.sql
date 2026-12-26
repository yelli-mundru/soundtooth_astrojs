-- Seed 3 public demo notes so /lab/live shows real Postgres rows immediately.
-- user_id is null for system-seeded public notes (users cannot edit/delete them via RLS).
insert into public.notes (user_id, title, body, is_public)
values
  (
    null,
    'Hello from local Supabase Postgres',
    'This row is served on-demand via Astro SSR (export const prerender = false).',
    true
  ),
  (
    null,
    'Row Level Security is enabled',
    'Public rows are visible to anon + authenticated. Private rows require matching auth.uid().',
    true
  ),
  (
    null,
    'Static and SSR coexist cleanly',
    'Your marketing pages stay CDN-fast while dynamic routes hit Postgres per request.',
    true
  );
