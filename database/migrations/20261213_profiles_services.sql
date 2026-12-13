-- Add OAuth-authorized services without changing existing profile data.
begin;

alter table public.profiles
  add column if not exists services text[] not null default '{}'::text[];

-- A table-level UPDATE grant would also allow users to modify services.
revoke update on table public.profiles from anon, authenticated;
grant update (full_name, username, birth_date, gender, phone, country)
  on table public.profiles to authenticated;

create or replace function public.record_oauth_service(p_user_id uuid, p_service text)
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
  set services = case
    when p_service = any(coalesce(services, '{}'::text[]))
      then coalesce(services, '{}'::text[])
    else array_append(coalesce(services, '{}'::text[]), p_service)
  end
  where id = p_user_id;

  if not found then
    raise exception 'Profile not found';
  end if;
end;
$$;

revoke all on function public.record_oauth_service(uuid, text) from public, anon, authenticated;
grant execute on function public.record_oauth_service(uuid, text) to service_role;

commit;
