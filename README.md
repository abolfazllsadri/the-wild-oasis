# The Wild Oasis

A modern hotel management application built with React and Supabase. The application allows hotel staff to manage cabins, guests, bookings, check-ins/check-outs, restaurant bills, and hotel settings through an intuitive dashboard.

## 🔗 Live Demo

👉 **[View Live Site](https://wild-oasis-asadri.netlify.app/)**

## ✨ Features

- Authentication & Authorization
- Dashboard Analytics
- Cabin Management
- Guest Management
- Booking Management
- Check-in / Check-out
- Restaurant Billing
- PDF Invoice Generation
- Application Settings
- Dark Mode

## 🏗️ Architecture Highlights

- Feature-based folder structure
- Custom Hooks
- Compound Components Pattern
- Reusable UI Components
- Protected Routes

## 🛠️ Tech Stack

- React
- React Router
- React Hook Form
- TanStack Query
- Supabase
- Styled Components
- Recharts
- React Context API
- React Hot Toast
- React Icons
- Vite

## 📸 Screenshots

### Login Page

![Login Page](./docs/screenshots/login-page.png)

### Dashboard (Light Mode)

![Dashboard Light Mode](./docs/screenshots/light-mode.png)

### Dashboard (Dark Mode)

![Dashboard Dark Mode](./docs/screenshots/dark-mode.png)

### Cabins

![Cabins](./docs/screenshots/cabins-page.png)

### Bookings

![Bookings](./docs/screenshots/bookings-page.png)

## 🔐 Roles and user management

Three roles control what a signed-in person can do:

| Role   | Can do                                                                                  |
| ------ | --------------------------------------------------------------------------------------- |
| owner  | Everything: users, roles, hotel settings, plus all staff actions                        |
| staff  | Create, edit and delete bookings, cabins, guests and restaurant charges. Settings: read |
| viewer | Read only                                                                               |

A person who can sign in but has no role sees "You don't have access yet".

How it is enforced (the interface only hides buttons, it is not the protection):

- **Database:** the `staff_roles` table holds each user's role. Nobody can write it through the API. Row Level Security policies on every table call `current_app_role()`, which reads the role on each request, so a changed role applies at once. Storage uploads are covered the same way.
- **Edge Function `admin-users`:** the only code that uses the `service_role` key (from the function's own environment, never in the browser or in any `VITE_` variable). It checks on the server that the caller is an owner, and it refuses to change, reset or remove the caller's own account.
- **Demo site:** a separate Supabase project with no `staff_roles` table. In demo mode the app treats everyone as a viewer and the demo database stays `SELECT` only.

Setup (once, on the real project):

1. SQL editor: run `supabase/roles/00_inspect_first.sql` and read the results.
2. Put your sign-in email in `supabase/roles/01_roles_and_policies.sql` (line marked `EDIT ME`) and run it.
3. Deploy the function: `supabase functions deploy admin-users` (needs the Supabase CLI, `supabase login` and `supabase link`).
4. Optional: `supabase secrets set ALLOWED_ORIGIN=https://your-admin-site.com` to accept calls only from your site.

New users are created by an owner on the Users page with a temporary password that the owner shares. They can change it on the Account page.

## Getting Started

### 1. Requirements

- Node.js 22
- npm

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Open `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` (your project URL and its **publishable** key).
Never put the secret / service key in a `VITE_` variable: those values are bundled into the public JavaScript.

Configure the following variables:

```env
VITE_PAGE_SIZE=10
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_KEY=your_supabase_anon_or_publishable_key
```

**Security warning:**

- Never expose your Supabase `service_role` key or any other secret key through a variable prefixed with `VITE_`.
- Vite exposes `VITE_` variables to client-side code. Only public client keys intended for browser use should be placed there.
- Turn off "Allow new users to sign up" and anonymous sign-ins (staff accounts are created by an admin).
- Keep Row Level Security on for every table.
- Keep the shared database policies in sync with the guest website that uses the same project.

## 🧪 Demo site (read-only)

The public demo runs on a **separate Supabase project** that holds only invented data, so it can never touch the real hotel data. Visitors click "Explore the demo" and get their own anonymous account that can only read.

Read-only is enforced in the database, not only in the interface (see `supabase-demo/`):

- Table privileges: signed-in visitors have `SELECT` only. `INSERT`, `UPDATE`, `DELETE` and `TRUNCATE` are revoked.
- Row Level Security: only `SELECT` policies exist. Signed-out requests read nothing.
- Storage: no upload policies, so nothing can be uploaded.
- The app also blocks writes in the browser (`src/services/supabase.ts`) to show a clear message. This is for convenience only.

Setup:

1. Create a new Supabase project (not the real one).
2. SQL Editor: run `supabase-demo/01_schema_and_security.sql`, then `supabase-demo/02_seed_demo_data.sql`.
3. Authentication > Sign In / Providers: turn on **Allow anonymous sign-ins**. If sign-in says that sign-ups are not allowed, also turn on "Allow new users to sign up" (in this demo project only). Enabling CAPTCHA (Turnstile) is recommended.
4. Deploy a second site (for example on Netlify) with these environment variables:

```
VITE_DEMO_MODE=true
VITE_SUPABASE_URL=<demo project URL>
VITE_SUPABASE_KEY=<demo project publishable key>
```

The seed dates are relative to the day it runs. Run `select public.seed_demo_data();` again every month or so to keep the dashboard populated (or schedule it with `pg_cron`).

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.
