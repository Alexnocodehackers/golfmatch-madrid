-- Activar RLS en todas las tablas
alter table public.courses       enable row level security;
alter table public.profiles      enable row level security;
alter table public.matches       enable row level security;
alter table public.match_players enable row level security;
alter table public.messages      enable row level security;

-- COURSES: lectura para autenticados; sin escritura desde la app (siembra por admin).
create policy "courses_select_authenticated"
  on public.courses for select
  to authenticated
  using (true);

-- PROFILES: lectura para autenticados (hace falta ver handicap de jugadores);
-- escritura solo sobre la fila propia.
create policy "profiles_select_authenticated"
  on public.profiles for select
  to authenticated
  using (true);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- MATCHES: lectura para autenticados; insert/update/delete solo del creador.
create policy "matches_select_authenticated"
  on public.matches for select
  to authenticated
  using (true);

create policy "matches_insert_own"
  on public.matches for insert
  to authenticated
  with check (auth.uid() = creator_id);

create policy "matches_update_own"
  on public.matches for update
  to authenticated
  using (auth.uid() = creator_id)
  with check (auth.uid() = creator_id);

create policy "matches_delete_own"
  on public.matches for delete
  to authenticated
  using (auth.uid() = creator_id);

-- MATCH_PLAYERS:
-- Lectura para cualquier autenticado (el detalle muestra la lista de apuntados a todos).
create policy "match_players_select_authenticated"
  on public.match_players for select
  to authenticated
  using (true);

-- Sin policy de INSERT: el alta solo ocurre vía join_match (SECURITY DEFINER)
-- o vía el trigger de creación del partido. Un cliente no puede insertar directo.

-- Salirse: borrar la propia fila SOLO si el partido sigue abierto y no eres el creador.
-- (El creador cancela el partido en vez de salirse.)
create policy "match_players_delete_own_while_open"
  on public.match_players for delete
  to authenticated
  using (
    user_id = auth.uid()
    and exists (
      select 1 from public.matches m
      where m.id = match_players.match_id
        and m.status = 'open'
        and m.creator_id <> auth.uid()
    )
  );

-- MESSAGES: select e insert SOLO si el usuario figura en match_players del partido.
create policy "messages_select_members"
  on public.messages for select
  to authenticated
  using (public.is_match_member(match_id, auth.uid()));

create policy "messages_insert_members"
  on public.messages for insert
  to authenticated
  with check (
    public.is_match_member(match_id, auth.uid())
    and user_id = auth.uid()
  );

-- REALTIME: publicar cambios de chat, plazas y estado del partido.
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.match_players;
alter publication supabase_realtime add table public.matches;

-- Payload completo en update/delete (necesario para plazas/estado en vivo y bajas).
alter table public.match_players replica identity full;
alter table public.matches       replica identity full;
