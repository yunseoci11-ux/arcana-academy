-- ARCANA ACADEMY: minimal private save table.
-- Run in Supabase SQL Editor only after creating your own Supabase project.
create table if not exists public.game_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.game_saves enable row level security;

create policy "Users can read their own save"
on public.game_saves for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own save"
on public.game_saves for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own save"
on public.game_saves for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
