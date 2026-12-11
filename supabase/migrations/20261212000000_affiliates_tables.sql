-- Clear any partial leftovers (safe: these tables are new and empty)
drop table if exists affiliate_payouts;
drop table if exists commissions;
drop table if exists affiliate_referrals;
drop table if exists affiliates;

-- Affiliates: people who refer clients
create table affiliates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  name text not null,
  email text not null,
  code text unique not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Referral clicks: each visit through an affiliate link
create table affiliate_referrals (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references affiliates(id) on delete cascade,
  clicked_at timestamptz not null default now(),
  order_id bigint references orders(id)
);

-- Commissions: one row per paid order
create table commissions (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references affiliates(id) on delete cascade,
  order_id bigint not null references orders(id),
  order_type text not null check (order_type in ('first', 'repeat')),
  rate numeric(4,2) not null,
  amount numeric(10,2) not null,
  status text not null default 'pending',
  available_on timestamptz not null,
  created_at timestamptz not null default now()
);

-- Payouts: one row per payout run
create table affiliate_payouts (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references affiliates(id) on delete cascade,
  amount numeric(10,2) not null,
  method text,
  payout_date date not null,
  status text not null default 'requested',
  created_at timestamptz not null default now()
);

-- Lock the tables: only server functions can access them
alter table affiliates enable row level security;
alter table affiliate_referrals enable row level security;
alter table commissions enable row level security;
alter table affiliate_payouts enable row level security;