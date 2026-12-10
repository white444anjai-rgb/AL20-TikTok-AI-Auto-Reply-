-- Supabase starter schema. Apply only after creating a private Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.tiktok_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null,
  account_type text not null check (account_type in ('personal','business')),
  tiktok_open_id text,
  display_name text,
  connection_status text not null default 'pending'
    check (connection_status in ('pending','connected','expired','revoked','unsupported')),
  granted_scopes text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id, account_type, tiktok_open_id)
);

create table if not exists public.comment_events (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references public.tiktok_accounts(id) on delete cascade,
  platform_comment_id text not null,
  video_id text,
  commenter_id text,
  comment_text text not null,
  ai_reply text,
  status text not null default 'received'
    check (status in ('received','drafted','sent','skipped','failed')),
  created_at timestamptz not null default now(),
  unique(account_id, platform_comment_id)
);

alter table public.tiktok_accounts enable row level security;
alter table public.comment_events enable row level security;

-- Add owner-scoped RLS policies after choosing your Supabase Auth strategy.
-- Never expose the Supabase service-role key in browser code.
