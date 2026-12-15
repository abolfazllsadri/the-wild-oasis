-- Roles for the admin dashboard: owner, staff, viewer.
--
--   owner  everything, including users, roles and hotel settings
--   staff  read + create/edit/delete bookings, cabins, guests, restaurant charges
--   viewer read only
--
-- Run in the Supabase SQL editor of the REAL project (never the demo project).
-- It runs in one transaction: if anything fails, nothing is changed.
--
-- BEFORE YOU RUN IT: put your own sign-in email on the line marked "EDIT ME".
--
-- Why the app tables stay safe for the guest website: the guest website uses
-- the service_role key on its server. That key bypasses RLS, so these policies
-- do not affect it.

begin;

-- 1. Roles ---------------------------------------------------------------

create type public.app_role as enum ('owner', 'staff', 'viewer');

create table public.staff_roles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       public.app_role not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.staff_roles enable row level security;

-- Nobody can write this table through the API. Only the Edge Function
-- (service_role) and the SQL editor can. A user can only read their own row.
revoke all on public.staff_roles from public, anon, authenticated;
grant select on public.staff_roles to authenticated;

create policy "Users read their own role"
  on public.staff_roles for select to authenticated
  using (user_id = (select auth.uid()));

-- 2. First owner (so you are not locked out) -------------------------------

do $$
declare
  v_email text := 'abolfazl1386@gmail.com';   -- EDIT ME
  v_id uuid;
begin
  select id into v_id from auth.users where lower(email) = lower(v_email);
  if v_id is null then
    raise exception 'No user with email %. Edit v_email at the top of this script.', v_email;
  end if;

  insert into public.staff_roles (user_id, role) values (v_id, 'owner')
  on conflict (user_id) do update set role = 'owner', updated_at = now();
end $$;

-- 3. Helper: the role of the signed-in user --------------------------------
-- security definer so it can read staff_roles; the role is checked on every
-- request (not copied into the token), so a changed role applies at once.

create or replace function public.current_app_role()
returns public.app_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.staff_roles where user_id = (select auth.uid())
$$;

revoke all on function public.current_app_role() from public, anon;
grant execute on function public.current_app_role() to authenticated;

-- 4. Replace the old policies on the app tables -------------------------------

do $$
declare
  r record;
begin
  -- Stop if something besides signed-in staff could read or write these tables:
  -- that would be the guest website using the anon key, which this script
  -- would break.
  if exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename in ('cabins', 'guests', 'bookings', 'settings', 'restaurant_bills')
      and ('anon' = any (roles) or 'public' = any (roles))
  ) then
    raise exception 'Some policies apply to anon/public. Run 00_inspect_first.sql, check who needs them, then remove this check on purpose.';
  end if;

  for r in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('cabins', 'guests', 'bookings', 'settings', 'restaurant_bills')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

alter table public.cabins           enable row level security;
alter table public.guests           enable row level security;
alter table public.bookings         enable row level security;
alter table public.settings         enable row level security;
alter table public.restaurant_bills enable row level security;

-- 5. New policies ---------------------------------------------------------------
-- Reading: any role. Writing: owner and staff. Settings: only owner can change.

do $$
declare
  t text;
begin
  foreach t in array array['cabins', 'guests', 'bookings', 'restaurant_bills'] loop
    execute format(
      'create policy "Any role can read" on public.%I for select to authenticated
         using ((select public.current_app_role()) is not null)', t);
    execute format(
      'create policy "Owner and staff can create" on public.%I for insert to authenticated
         with check ((select public.current_app_role()) in (''owner'', ''staff''))', t);
    execute format(
      'create policy "Owner and staff can edit" on public.%I for update to authenticated
         using ((select public.current_app_role()) in (''owner'', ''staff''))
         with check ((select public.current_app_role()) in (''owner'', ''staff''))', t);
    execute format(
      'create policy "Owner and staff can delete" on public.%I for delete to authenticated
         using ((select public.current_app_role()) in (''owner'', ''staff''))', t);
  end loop;
end $$;

create policy "Any role can read" on public.settings
  for select to authenticated
  using ((select public.current_app_role()) is not null);

-- To let staff change settings too, replace 'owner' with 'owner', 'staff'
create policy "Only owner can edit" on public.settings
  for update to authenticated
  using ((select public.current_app_role()) = 'owner')
  with check ((select public.current_app_role()) = 'owner');

-- 6. Storage (cabin photos and avatars) -----------------------------------------
-- Both buckets are public, so images load without a policy. These policies
-- decide who can upload, replace or delete files.

do $$
declare
  r record;
begin
  for r in
    select policyname from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and (coalesce(qual, '') ~ '(cabin-images|avatars)'
           or coalesce(with_check, '') ~ '(cabin-images|avatars)')
  loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

create policy "Owner and staff manage cabin photos"
  on storage.objects for all to authenticated
  using (
    bucket_id = 'cabin-images'
    and (select public.current_app_role()) in ('owner', 'staff')
  )
  with check (
    bucket_id = 'cabin-images'
    and (select public.current_app_role()) in ('owner', 'staff')
  );

-- Any signed-in staff member (even a viewer) may upload their own avatar.
-- File names look like avatar-<user id>-<random>, see updateCurrentUser().
create policy "Staff upload their own avatar"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (select public.current_app_role()) is not null
    and name like 'avatar-' || (select auth.uid())::text || '-%'
  );

commit;