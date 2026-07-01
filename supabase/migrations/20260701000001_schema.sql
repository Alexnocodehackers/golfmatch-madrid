-- GolfMatch Madrid — esquema base
-- Extensiones
create extension if not exists "pgcrypto";

-- Estado de un partido
do $$
begin
  if not exists (select 1 from pg_type where typname = 'match_status') then
    create type public.match_status as enum ('open', 'full', 'cancelled');
  end if;
end$$;

-- Campos curados de Madrid (solo lectura para usuarios; siembra por admin)
create table public.courses (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  zone        text,
  holes       int  not null default 18,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Perfil de usuario (1:1 con auth.users). handicap obligatorio para operar.
create table public.profiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  full_name      text,
  avatar_url     text,
  handicap       numeric(4,1) check (handicap >= -10 and handicap <= 54),
  home_course_id uuid references public.courses(id) on delete set null,
  created_at     timestamptz not null default now()
);

-- Partidos
create table public.matches (
  id            uuid primary key default gen_random_uuid(),
  creator_id    uuid not null references public.profiles(id) on delete cascade,
  course_id     uuid not null references public.courses(id),
  tee_datetime  timestamptz not null,
  total_slots   int not null check (total_slots between 2 and 8),
  handicap_min  numeric(4,1) not null,
  handicap_max  numeric(4,1) not null,
  notes         text,
  status        public.match_status not null default 'open',
  filled_at     timestamptz,
  created_at    timestamptz not null default now(),
  constraint handicap_range_valid check (handicap_min <= handicap_max)
);

-- Jugadores apuntados (tabla de unión). PK compuesta.
create table public.match_players (
  match_id   uuid not null references public.matches(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (match_id, user_id)
);

-- Chat de grupo por partido
create table public.messages (
  id          uuid primary key default gen_random_uuid(),
  match_id    uuid not null references public.matches(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  body        text not null check (length(btrim(body)) > 0 and length(body) <= 2000),
  created_at  timestamptz not null default now()
);

-- Índices para las consultas del producto
create index idx_matches_status_tee on public.matches (status, tee_datetime);
create index idx_matches_course     on public.matches (course_id);
create index idx_matches_creator    on public.matches (creator_id);
create index idx_match_players_user on public.match_players (user_id);
create index idx_messages_match     on public.messages (match_id, created_at);
