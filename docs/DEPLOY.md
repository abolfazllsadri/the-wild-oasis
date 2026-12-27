# Deploying The Wild Oasis

Two separate sites, two separate Supabase projects:

| Site               | Supabase project         | `VITE_DEMO_MODE` |
| ------------------ | ------------------------ | ---------------- |
| Admin (real hotel) | real project             | `false`          |
| Public demo        | demo project (fake data) | `true`           |

Never point the demo site at the real project.

## 1. Real Supabase project (once)

1. Authentication > Sign In / Providers: turn **off** "Allow new users to sign up" and anonymous sign-ins.
2. SQL Editor: run `supabase/roles/00_inspect_first.sql` and read it.
3. Put your sign-in email in `supabase/roles/01_roles_and_policies.sql` (line `EDIT ME`) and run the whole file.
4. Check: `select * from public.staff_roles;` shows you as `owner`. If the table is "not found", run `notify pgrst, 'reload schema';`.
5. Optional: run `supabase/guests_unique_email.sql` (first query must return no rows).
6. Deploy the Edge Function (only the Users page needs it):
   ```bash
   supabase login
   supabase link --project-ref <your-project-ref>
   supabase functions deploy admin-users
   supabase secrets set ALLOWED_ORIGIN=https://<your-admin-site>
   ```
7. Authentication > URL Configuration: set **Site URL** to the admin site and add `https://<your-admin-site>/set-password` to **Redirect URLs** (needed by "Forgot your password?").
8. Authentication > SMTP: add your own SMTP provider. Supabase's built-in mail server is rate limited and meant for testing.

## 2. Admin site (Netlify)

1. Netlify > Add new site > Import from GitHub > this repo. `netlify.toml` already sets build command, publish folder and Node version.
2. Site configuration > Environment variables:
   ```
   VITE_SUPABASE_URL=https://<real-project-ref>.supabase.co
   VITE_SUPABASE_KEY=sb_publishable_...
   VITE_DEMO_MODE=false
   ```
   Only the **publishable** key. Never the secret key, never in a `VITE_` variable.
3. Deploy. Every push to `main` deploys again; pull requests get preview URLs.

## 3. Demo site (Netlify)

Follow "Demo site" in the README (separate Supabase project), then a second Netlify site with `VITE_DEMO_MODE=true` and the demo project's URL and key.

## 4. After the first deploy: check by hand

- [ ] Log in as owner: Users page loads, you can change a role.
- [ ] Log in as a `staff` user: no Users page; can create a booking.
- [ ] Log in as a `viewer` user: no add/edit/delete buttons; a direct request to the API for a write is refused.
- [ ] A person with no role sees "You don't have access yet".
- [ ] Upload a cabin image; it shows in the table.
- [ ] Check in a booking; download an invoice PDF.
- [ ] "Forgot your password?" email arrives and `/set-password` works.
- [ ] Reload a deep link such as `/bookings/5` (must not 404).
- [ ] Browser console has no red errors; DevTools > Network shows no request to a host other than your site, Supabase and Google Fonts.
- [ ] Demo site: "Explore the demo" works and every write is refused.

## 5. Keeping it healthy

- Dependencies: run `npm outdated` monthly; CI (`.github/workflows/ci.yml`) runs typecheck, lint and build on every push.
- Demo data: run `select public.seed_demo_data();` in the demo project about once a month.
- Backups: Supabase paid plans have daily backups; on the free plan export the data (`supabase db dump`) now and then.
- If you add another service (analytics, another image host), allow its address in the `Content-Security-Policy` header in `netlify.toml`, or the browser will block it.
