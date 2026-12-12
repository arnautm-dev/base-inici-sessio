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

create unique index if not exists profiles_username_lower_idx
  on public.profiles (lower(username));

alter table public.profiles enable row level security;
grant select on table public.profiles to authenticated;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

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
begin
  profile_full_name := btrim(coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  profile_username := btrim(coalesce(new.raw_user_meta_data ->> 'username', ''));

  if char_length(profile_full_name) < 1 or char_length(profile_full_name) > 120 then
    raise exception 'Invalid full name';
  end if;

  if profile_username !~ '^[A-Za-z0-9._]{3,30}$' then
    raise exception 'Invalid username';
  end if;

  insert into public.profiles (id, full_name, username)
  values (new.id, profile_full_name, profile_username)
  on conflict (id) do update
    set full_name = excluded.full_name,
        username = excluded.username,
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
create or replace function public.get_email_by_username(p_username text)
returns text
language sql
security definer
set search_path = public, auth
stable
as $$
  select u.email
  from public.profiles p
  join auth.users u on u.id = p.id
  where lower(p.username) = lower(p_username)
  limit 1;
$$;

revoke all on function public.get_email_by_username(text) from public, anon, authenticated;
grant execute on function public.get_email_by_username(text) to anon, authenticated;

revoke all on function public.is_username_available(text) from public, anon, authenticated;
grant execute on function public.is_username_available(text) to anon, authenticated;
