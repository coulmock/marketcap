-- MarketCap — portfolio & watchlist schema
--
-- How to apply: Supabase Dashboard → SQL Editor → New query → paste this whole
-- file → Run. Safe to re-run: tables use IF NOT EXISTS and policies are dropped
-- before being recreated.
--
-- Design note: only user-owned facts live here (which symbols, how many shares,
-- cost basis). Live market data — current price, company name, logo, day change —
-- is fetched from the market provider at render time and intentionally NOT stored,
-- so it never goes stale in the database.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

-- A user's positions. One row per (user, symbol); use an upsert to add shares.
create table if not exists public.holdings (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  symbol       text not null check (char_length(symbol) between 1 and 12),
  shares       numeric not null check (shares > 0),
  avg_cost     numeric not null check (avg_cost >= 0),   -- cost basis per share, USD
  purchased_at date,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (user_id, symbol)
);

-- Symbols the user is tracking (the dashboard "summary" rail).
create table if not exists public.watchlist_items (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  symbol     text not null check (char_length(symbol) between 1 and 12),
  created_at timestamptz not null default now(),
  unique (user_id, symbol)
);

-- ---------------------------------------------------------------------------
-- Keep holdings.updated_at current on every update
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists holdings_set_updated_at on public.holdings;
create trigger holdings_set_updated_at
  before update on public.holdings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row-Level Security: every row is private to its owner
-- ---------------------------------------------------------------------------
alter table public.holdings        enable row level security;
alter table public.watchlist_items enable row level security;

-- holdings
drop policy if exists "holdings_select_own" on public.holdings;
create policy "holdings_select_own" on public.holdings
  for select using (auth.uid() = user_id);

drop policy if exists "holdings_insert_own" on public.holdings;
create policy "holdings_insert_own" on public.holdings
  for insert with check (auth.uid() = user_id);

drop policy if exists "holdings_update_own" on public.holdings;
create policy "holdings_update_own" on public.holdings
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "holdings_delete_own" on public.holdings;
create policy "holdings_delete_own" on public.holdings
  for delete using (auth.uid() = user_id);

-- watchlist_items
drop policy if exists "watchlist_select_own" on public.watchlist_items;
create policy "watchlist_select_own" on public.watchlist_items
  for select using (auth.uid() = user_id);

drop policy if exists "watchlist_insert_own" on public.watchlist_items;
create policy "watchlist_insert_own" on public.watchlist_items
  for insert with check (auth.uid() = user_id);

drop policy if exists "watchlist_delete_own" on public.watchlist_items;
create policy "watchlist_delete_own" on public.watchlist_items
  for delete using (auth.uid() = user_id);
