-- Estrutura SQL preparada para futura implantação no Supabase (PostgreSQL + RLS)
-- Projetada seguindo minimização de dados da LGPD (sem coleta pública de diagnósticos clínicos).

create extension if not exists "pgcrypto";

create table if not exists public.professionals (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on delete set null,
  full_name text not null,
  crefito_number text,
  biography text,
  academic_formation text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.modalities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  is_confirmed boolean not null default false,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.availability_slots (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.professionals (id) on delete cascade,
  weekday smallint not null check (weekday between 0 and 6),
  period text not null check (period in ('Manhã', 'Tarde', 'Noite')),
  start_time time not null,
  end_time time not null,
  service_regions text[] not null default '{}',
  is_available boolean not null default true
);

create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid references public.professionals (id) on delete set null,
  modality_id uuid references public.modalities (id) on delete set null,
  patient_full_name text not null,
  patient_phone text not null,
  care_need text not null,
  preferred_date date not null,
  preferred_period text not null,
  neighborhood text not null,
  address text not null,
  administrative_notes text,
  lgpd_consent_accepted boolean not null default false check (lgpd_consent_accepted = true),
  lgpd_consent_timestamp timestamptz not null default now(),
  status text not null default 'pending_review' check (
    status in ('pending_review', 'confirmed', 'rescheduled', 'completed', 'cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_certificates (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.professionals (id) on delete cascade,
  course_name text not null,
  workload_hours integer not null,
  instructor_name text not null,
  event_name text not null,
  informed_realization_date date not null,
  issuing_institution text not null,
  original_image_url text,
  name_spelling_confirmed boolean not null default false,
  emission_date_confirmed boolean not null default false,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.service_locations (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.professionals (id) on delete cascade,
  city text not null,
  neighborhood text,
  is_active boolean not null default true
);

create table if not exists public.request_notifications (
  id uuid primary key default gen_random_uuid(),
  appointment_request_id uuid not null references public.appointment_requests (id) on delete cascade,
  recipient_professional_id uuid not null references public.professionals (id) on delete cascade,
  channel text not null check (channel in ('whatsapp', 'email', 'in_app')),
  sent_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.appointment_history (
  id uuid primary key default gen_random_uuid(),
  appointment_request_id uuid not null references public.appointment_requests (id) on delete cascade,
  previous_status text,
  new_status text not null,
  changed_by_user_id uuid references auth.users (id) on delete set null,
  administrative_reason text,
  created_at timestamptz not null default now()
);

-- Segurança Row Level Security (RLS)
alter table public.professionals enable row level security;
alter table public.modalities enable row level security;
alter table public.availability_slots enable row level security;
alter table public.appointment_requests enable row level security;
alter table public.course_certificates enable row level security;
alter table public.service_locations enable row level security;
alter table public.request_notifications enable row level security;
alter table public.appointment_history enable row level security;

-- Leitura pública apenas para dados institucionais ativos
create policy "Public read active professionals"
  on public.professionals for select
  using (is_active = true);

create policy "Public read active modalities"
  on public.modalities for select
  using (is_active = true);

create policy "Public read public certificates"
  on public.course_certificates for select
  using (is_public = true);

create policy "Public read active service locations"
  on public.service_locations for select
  using (is_active = true);

-- Inserção pública controlada para solicitações com consentimento LGPD
create policy "Public insert appointment request with consent"
  on public.appointment_requests for insert
  with check (lgpd_consent_accepted = true);

-- Leitura e gestão restritas a profissionais autenticados (painel administrativo)
create policy "Authenticated professionals manage requests"
  on public.appointment_requests for select
  using (auth.role() = 'authenticated');

create policy "Authenticated professionals update requests"
  on public.appointment_requests for update
  using (auth.role() = 'authenticated');
