-- Las funciones de trigger no deben ser invocables vía RPC por ningún rol.
revoke all on function public.add_creator_as_player() from public, anon, authenticated;
revoke all on function public.handle_new_user()        from public, anon, authenticated;

-- is_match_member: la usan las policies de RLS; authenticated la necesita, anon no.
revoke all on function public.is_match_member(uuid, uuid) from public, anon, authenticated;
grant execute on function public.is_match_member(uuid, uuid) to authenticated;

-- join_match: solo autenticados; nunca anon.
revoke all on function public.join_match(uuid) from public, anon, authenticated;
grant execute on function public.join_match(uuid) to authenticated;
