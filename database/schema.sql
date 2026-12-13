-- Run this entire script in the Supabase SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  username text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint profiles_full_name_check check (char_length(btrim(full_name)) between 1 and 120),
  constraint profiles_username_check check (username ~ '^[A-Za-z0-9._]{3,30}$')
);

alter table public.profiles
  add column if not exists birth_date date,
  add column if not exists gender text,
  add column if not exists phone text,
  add column if not exists country text,
  add column if not exists services text[] not null default '{}'::text[];

alter table public.profiles
  drop constraint if exists profiles_birth_date_check,
  add constraint profiles_birth_date_check
    check (birth_date is null or birth_date <= current_date);

alter table public.profiles
  drop constraint if exists profiles_gender_check,
  add constraint profiles_gender_check
    check (gender is null or gender in ('home', 'dona', 'no-binari', 'prefereixo-no-dir-ho'));

alter table public.profiles
  drop constraint if exists profiles_phone_check,
  add constraint profiles_phone_check
    check (phone is null or char_length(btrim(phone)) <= 30);

alter table public.profiles
  drop constraint if exists profiles_country_check,
  add constraint profiles_country_check
    check (country is null or char_length(btrim(country)) between 1 and 80);

create unique index if not exists profiles_username_lower_idx
  on public.profiles (lower(username));

alter table public.profiles enable row level security;
grant select on table public.profiles to authenticated;
revoke update on table public.profiles from anon, authenticated;
grant update (full_name, username, birth_date, gender, phone, country)
  on table public.profiles to authenticated;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'client_id') is null
  );

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'client_id') is null
  )
  with check (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'client_id') is null
  );

-- The trigger creates the profile from safe auth metadata.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  profile_full_name text;
  profile_username text;
  profile_birth_date date;
  profile_gender text;
  profile_phone text;
  profile_country text;
begin
  profile_full_name := btrim(coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  profile_username := btrim(coalesce(new.raw_user_meta_data ->> 'username', ''));
  profile_birth_date := nullif(new.raw_user_meta_data ->> 'birth_date', '')::date;
  profile_gender := nullif(new.raw_user_meta_data ->> 'gender', '');
  profile_phone := nullif(btrim(coalesce(new.raw_user_meta_data ->> 'phone', '')), '');
  profile_country := btrim(coalesce(new.raw_user_meta_data ->> 'country', ''));

  if char_length(profile_full_name) < 1 or char_length(profile_full_name) > 120 then
    raise exception 'Invalid full name';
  end if;

  if profile_username !~ '^[A-Za-z0-9._]{3,30}$' then
    raise exception 'Invalid username';
  end if;

  if profile_birth_date is null or profile_birth_date > current_date then
    raise exception 'Invalid birth date';
  end if;

  if profile_gender not in ('home', 'dona', 'no-binari', 'prefereixo-no-dir-ho') then
    raise exception 'Invalid gender';
  end if;

  if char_length(profile_country) < 1 or char_length(profile_country) > 80 then
    raise exception 'Invalid country';
  end if;

  insert into public.profiles (id, full_name, username, birth_date, gender, phone, country)
  values (new.id, profile_full_name, profile_username, profile_birth_date, profile_gender, profile_phone, profile_country)
  on conflict (id) do update
    set full_name = excluded.full_name,
        username = excluded.username,
        birth_date = excluded.birth_date,
        gender = excluded.gender,
        phone = excluded.phone,
        country = excluded.country,
        updated_at = timezone('utc', now());

  return new;
exception
  when unique_violation then
    raise exception 'The username is already in use';
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.update_profile_timestamp()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.update_profile_timestamp();

-- Only the trusted OAuth consent Edge Function can record an approved service.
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

-- Only the trusted OAuth revocation Edge Function can remove a service grant.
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

-- Public username availability check used before registration.
create or replace function public.is_username_available(p_username text)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select
    p_username ~ '^[A-Za-z0-9._]{3,30}$'
    and not exists (
      select 1
      from public.profiles
      where lower(username) = lower(p_username)
    );
$$;

-- Resolves a username to the email used by Supabase Password authentication.
-- OAuth clients are not allowed to use this function.
create or replace function public.get_email_by_username(p_username text)
returns text
language plpgsql
security definer
set search_path = ''
stable
as $$
begin
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'OAuth clients cannot use this function';
  end if;

  if p_username !~ '^[A-Za-z0-9._]{3,30}$' then
    return null;
  end if;

  return (
    select u.email
    from public.profiles p
    join auth.users u on u.id = p.id
    where lower(p.username) = lower(p_username)
    limit 1
  );
end;
$$;

revoke all on function public.get_email_by_username(text) from public, anon, authenticated;
grant execute on function public.get_email_by_username(text) to anon, authenticated;

revoke all on function public.is_username_available(text) from public, anon, authenticated;
grant execute on function public.is_username_available(text) to anon, authenticated;
