create extension if not exists pgcrypto;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 initial_bankroll numeric(14,2) not null default 0,
 currency text not null default 'INR',
 timezone text not null default 'Asia/Kolkata',
 created_at timestamptz not null default now()
);
create table public.matches (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 home_team text not null, away_team text not null, tournament text,
 format text check (format in ('T20','ODI','Test','Other')),
 match_date date, created_at timestamptz not null default now()
);
create table public.trades (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 match_id uuid references public.matches(id) on delete set null,
 market text not null, custom_market text,
 selection text not null, side text not null check (side in ('BACK','LAY')),
 odds numeric(10,3) not null check (odds > 1),
 stake numeric(14,2) not null check (stake >= 0),
 liability numeric(14,2) not null default 0,
 entry_at timestamptz not null, exit_at timestamptz,
 exit_odds numeric(10,3), gross_pnl numeric(14,2), commission numeric(14,2) default 0,
 net_pnl numeric(14,2), status text not null default 'OPEN' check(status in ('OPEN','SETTLED','VOID')),
 notes text, tags text[] not null default '{}', day_grade text, execution_grade text,
 sleep_hours numeric(4,2), feeling_grade text, created_at timestamptz not null default now()
);
create table public.trade_exits (
 id uuid primary key default gen_random_uuid(),
 trade_id uuid not null references public.trades(id) on delete cascade,
 exit_at timestamptz not null, exit_odds numeric(10,3), stake_closed numeric(14,2) not null,
 realized_pnl numeric(14,2), commission numeric(14,2) default 0
);
create table public.risk_settings (
 user_id uuid primary key references auth.users(id) on delete cascade,
 daily_loss_limit numeric(14,2) default 0, max_portfolio_exposure_pct numeric(6,3) default 10,
 max_single_match_exposure_pct numeric(6,3) default 5, day_multiplier numeric(6,3) default 1,
 execution_multiplier numeric(6,3) default 1, updated_at timestamptz default now()
);
create table public.tags (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 name text not null, unique(user_id,name)
);
alter table public.profiles enable row level security;
alter table public.matches enable row level security;
alter table public.trades enable row level security;
alter table public.trade_exits enable row level security;
alter table public.risk_settings enable row level security;
alter table public.tags enable row level security;
create policy "profile owner" on public.profiles for all using (auth.uid()=id) with check (auth.uid()=id);
create policy "matches owner" on public.matches for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "trades owner" on public.trades for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "exits owner" on public.trade_exits for all using (exists(select 1 from public.trades t where t.id=trade_id and t.user_id=auth.uid())) with check (exists(select 1 from public.trades t where t.id=trade_id and t.user_id=auth.uid()));
create policy "risk owner" on public.risk_settings for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "tags owner" on public.tags for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
