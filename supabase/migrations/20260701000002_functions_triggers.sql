-- Helper para RLS del chat: ¿el usuario está apuntado al partido?
-- SECURITY DEFINER evita recursión de RLS al consultar match_players desde sus propias policies.
create or replace function public.is_match_member(_match_id uuid, _user_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.match_players mp
    where mp.match_id = _match_id and mp.user_id = _user_id
  );
$$;

-- Al crear un partido, el creador queda apuntado como primer jugador.
create or replace function public.add_creator_as_player()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.match_players (match_id, user_id)
  values (new.id, new.creator_id)
  on conflict do nothing;
  return new;
end;
$$;

create trigger trg_add_creator_as_player
after insert on public.matches
for each row execute function public.add_creator_as_player();

-- Al registrarse un usuario en auth, se crea su fila de perfil (sin handicap todavía).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Núcleo del matchmaking: unión atómica con validación en servidor.
-- Comprueba estado, plaza y rango de handicap; inserta; y si llena, marca 'full' + filled_at.
create or replace function public.join_match(_match_id uuid)
returns public.matches
language plpgsql
security definer
set search_path = public
as $$
declare
  v_match    public.matches;
  v_handicap numeric;
  v_count    int;
begin
  -- Bloquea la fila del partido para evitar condiciones de carrera.
  select * into v_match from public.matches where id = _match_id for update;
  if not found then
    raise exception 'MATCH_NOT_FOUND';
  end if;

  if v_match.status <> 'open' then
    raise exception 'MATCH_NOT_OPEN';
  end if;

  select handicap into v_handicap from public.profiles where id = auth.uid();
  if v_handicap is null then
    raise exception 'PROFILE_INCOMPLETE';
  end if;

  if v_handicap < v_match.handicap_min or v_handicap > v_match.handicap_max then
    raise exception 'HANDICAP_OUT_OF_RANGE';
  end if;

  if exists (
    select 1 from public.match_players
    where match_id = _match_id and user_id = auth.uid()
  ) then
    raise exception 'ALREADY_JOINED';
  end if;

  select count(*) into v_count from public.match_players where match_id = _match_id;
  if v_count >= v_match.total_slots then
    raise exception 'MATCH_FULL';
  end if;

  insert into public.match_players (match_id, user_id) values (_match_id, auth.uid());
  v_count := v_count + 1;

  if v_count >= v_match.total_slots then
    update public.matches
       set status = 'full', filled_at = now()
     where id = _match_id
    returning * into v_match;
  end if;

  return v_match;
end;
$$;

-- Solo usuarios autenticados pueden invocar join_match.
revoke all on function public.join_match(uuid) from public;
grant execute on function public.join_match(uuid) to authenticated;
