create extension if not exists "pgcrypto";

create type public.user_role as enum ('artist', 'band', 'organizer', 'venue', 'sponsor', 'admin', 'enterprise');
create type public.booking_status as enum ('draft', 'proposed', 'contracting', 'deposit_due', 'confirmed', 'live', 'completed', 'cancelled');
create type public.contract_status as enum ('draft', 'review', 'sent', 'signed', 'active', 'fulfilled', 'disputed');
create type public.payment_status as enum ('pending', 'escrowed', 'released', 'refunded', 'failed');

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  plan text not null default 'enterprise',
  sso_enabled boolean not null default false,
  white_label_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete set null,
  role public.user_role not null,
  full_name text not null,
  avatar_url text,
  city text,
  country text,
  response_sla_minutes int not null default 1440,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.artists (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  stage_name text not null,
  genres text[] not null default '{}',
  base_price numeric(12,2) not null default 0,
  media_kit jsonb not null default '{}'::jsonb,
  portfolio jsonb not null default '{}'::jsonb,
  audience_metrics jsonb not null default '{}'::jsonb,
  career_goals jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.bands (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  genres text[] not null default '{}',
  split_rules jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.organizers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  company_name text,
  operating_regions text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.venues (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete set null,
  name text not null,
  address jsonb not null default '{}'::jsonb,
  capacity int not null,
  technical_specs jsonb not null default '{}'::jsonb,
  equipment_inventory jsonb not null default '{}'::jsonb,
  availability_rules jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.sponsors (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  brand_name text not null,
  target_demographics jsonb not null default '{}'::jsonb,
  campaign_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete set null,
  organizer_id uuid references public.organizers(id) on delete set null,
  venue_id uuid references public.venues(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  budget numeric(12,2) not null default 0,
  forecast jsonb not null default '{}'::jsonb,
  run_sheet jsonb not null default '[]'::jsonb,
  risk_report jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  artist_id uuid references public.artists(id) on delete set null,
  band_id uuid references public.bands(id) on delete set null,
  status public.booking_status not null default 'draft',
  quoted_fee numeric(12,2) not null default 0,
  requirements jsonb not null default '{}'::jsonb,
  success_probability numeric(5,2),
  created_at timestamptz not null default now()
);

create table public.contracts (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  status public.contract_status not null default 'draft',
  current_version int not null default 1,
  health_score numeric(5,2) not null default 100,
  obligations jsonb not null default '[]'::jsonb,
  audit_trail jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.contract_versions (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  version int not null,
  body text not null,
  clause_analysis jsonb not null default '{}'::jsonb,
  pdf_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique(contract_id, version)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  status public.payment_status not null default 'pending',
  amount numeric(12,2) not null,
  due_at timestamptz,
  split_rules jsonb not null default '{}'::jsonb,
  tax_records jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id) on delete cascade,
  provider text not null,
  provider_reference text not null,
  amount numeric(12,2) not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text,
  attachments jsonb not null default '[]'::jsonb,
  voice_note_url text,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  subject_profile_id uuid not null references public.profiles(id) on delete cascade,
  event_id uuid references public.events(id) on delete set null,
  rating int not null check (rating between 1 and 5),
  quality_score numeric(5,2) not null default 0,
  body text,
  created_at timestamptz not null default now()
);

create table public.trust_scores (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  score numeric(5,2) not null default 50,
  payment_reliability numeric(5,2) not null default 50,
  response_speed numeric(5,2) not null default 50,
  contract_compliance numeric(5,2) not null default 50,
  professionalism numeric(5,2) not null default 50,
  event_completion numeric(5,2) not null default 50,
  audience_feedback numeric(5,2) not null default 50,
  calculated_at timestamptz not null default now()
);

create table public.industry_insights (
  id uuid primary key default gen_random_uuid(),
  market text not null,
  signal_type text not null,
  payload jsonb not null,
  confidence numeric(5,2) not null,
  created_at timestamptz not null default now()
);

create table public.career_metrics (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null references public.artists(id) on delete cascade,
  metric_date date not null,
  revenue numeric(12,2) not null default 0,
  audience_growth numeric(8,2) not null default 0,
  engagement jsonb not null default '{}'::jsonb,
  unique(artist_id, metric_date)
);

create table public.analytics (
  id uuid primary key default gen_random_uuid(),
  owner_profile_id uuid references public.profiles(id) on delete cascade,
  event_id uuid references public.events(id) on delete cascade,
  metric_name text not null,
  metric_value numeric(14,4),
  dimensions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  owner_profile_id uuid references public.profiles(id) on delete cascade,
  url text not null,
  asset_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  permission text not null,
  created_at timestamptz not null default now(),
  unique(organization_id, profile_id, permission)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  target_table text,
  target_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  ip_address inet,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index profiles_organization_role_idx on public.profiles (organization_id, role);
create index events_organization_starts_idx on public.events (organization_id, starts_at);
create index bookings_event_status_idx on public.bookings (event_id, status);
create index contracts_booking_status_idx on public.contracts (booking_id, status);
create index payments_booking_status_idx on public.payments (booking_id, status);
create index messages_event_created_idx on public.messages (event_id, created_at desc);
create index notifications_profile_read_idx on public.notifications (profile_id, read_at);
create index industry_insights_market_type_idx on public.industry_insights (market, signal_type, created_at desc);
create index analytics_owner_metric_idx on public.analytics (owner_profile_id, metric_name, created_at desc);
create index activity_logs_org_created_idx on public.activity_logs (organization_id, created_at desc);
create index audit_logs_org_created_idx on public.audit_logs (organization_id, created_at desc);

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.artists enable row level security;
alter table public.bands enable row level security;
alter table public.organizers enable row level security;
alter table public.venues enable row level security;
alter table public.sponsors enable row level security;
alter table public.events enable row level security;
alter table public.bookings enable row level security;
alter table public.contracts enable row level security;
alter table public.contract_versions enable row level security;
alter table public.payments enable row level security;
alter table public.transactions enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.reviews enable row level security;
alter table public.trust_scores enable row level security;
alter table public.industry_insights enable row level security;
alter table public.career_metrics enable row level security;
alter table public.analytics enable row level security;
alter table public.media_assets enable row level security;
alter table public.permissions enable row level security;
alter table public.teams enable row level security;
alter table public.activity_logs enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles can read organization members"
  on public.profiles for select
  using (
    id = auth.uid()
    or organization_id in (select organization_id from public.profiles where id = auth.uid())
  );

create policy "profiles can update self"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "organization data visible to members"
  on public.organizations for select
  using (id in (select organization_id from public.profiles where profiles.id = auth.uid()));

create publication supabase_realtime for table
  public.events,
  public.bookings,
  public.messages,
  public.notifications,
  public.activity_logs;
