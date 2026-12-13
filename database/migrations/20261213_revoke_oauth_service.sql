-- Let the trusted OAuth revocation Edge Function remove service markers.
begin;

create or replace function public.remove_oauth_service(p_user_id uuid, p_service text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_service is null or p_service not in ('noteflow55', 'estudipro') then
    raise exception 'Invalid OAuth service';
  end if;

  update public.profiles
  set services = array_remove(coalesce(services, '{}'::text[]), p_service)
  where id = p_user_id;

  if not found then
    raise exception 'Profile not found';
  end if;
end;
$$;

revoke all on function public.remove_oauth_service(uuid, text) from public, anon, authenticated;
grant execute on function public.remove_oauth_service(uuid, text) to service_role;

commit;
