-- Explicit table-level privileges (required alongside RLS policies)
grant select on table public.notes to anon, authenticated;
grant insert, update, delete on table public.notes to authenticated;
