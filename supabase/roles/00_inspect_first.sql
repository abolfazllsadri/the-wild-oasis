-- Run these three queries FIRST (one at a time) and read the results.
-- They change nothing. They show what 01_roles_and_policies.sql will replace.

-- 1) Who can sign in to the admin dashboard today?
--    Everyone listed here will have NO access until they get a role.
select id, email, created_at, last_sign_in_at
from auth.users
order by created_at;

-- 2) Current policies on the app tables.
--    01_roles_and_policies.sql drops all of them and recreates role based ones.
--    If any row has "anon" or "public" in roles, stop and read the note in 01.
select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and tablename in ('cabins', 'guests', 'bookings', 'settings', 'restaurant_bills')
order by tablename, cmd;

-- 3) Current storage policies. Policies that do not mention a bucket are NOT
--    touched by the script. If one of them lets "authenticated" write to
--    storage.objects without a role check, drop it by hand after step 01.
select policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by policyname;