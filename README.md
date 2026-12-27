# The Wild Oasis

An admin dashboard for a small cabin hotel: bookings, cabins, guests, check-ins, restaurant charges and staff accounts, with role-based access that is enforced in the database.

## 🔗 Live demo

👉 **[the-wild-oasis-demo-as.netlify.app](https://the-wild-oasis-demo-as.netlify.app)**

Click **Explore the demo**. It runs on a separate Supabase project that holds only invented data, and every write is refused by the database, so you can click freely.

## 💡 Why this project

A hotel team needs one place to run the day: who arrives, which cabin is free, who has paid. This app is built the way a real internal tool should be:

- **Security lives in the database.** Roles are checked by Row Level Security policies on every request. Hidden buttons are only a convenience.
- **The demo can never touch real data.** It is a second Supabase project with `SELECT`-only privileges.
- **No secret in the browser.** Creating users needs the `service_role` key, so that code runs only inside a Supabase Edge Function, after it checks that the caller is an owner.
- **Typed end to end.** The whole codebase is TypeScript (strict), with types generated from the database schema.

## ✨ Features

- **Dashboard:** sales, check-ins, occupancy, stay-length chart and today's arrivals and departures (last 7, 30 or 90 days)
- **Bookings:** search by guest, email, cabin or number; filter by status; sort; pagination with prefetch; booking details; create and edit
- **Check-in / check-out:** breakfast add-on, payment confirmation
- **Cabins:** photos, capacity, price and discount
- **Guests:** guest list, nationality with flag, create and edit
- **Restaurant charges** and **PDF invoices**
- **Users and roles:** owners create users and change roles (owner, staff, viewer)
- **Settings:** stay limits and breakfast price
- **Account:** change name, avatar and password; "Forgot your password?" by email
- **Interface:** dark mode, responsive tables that become cards on small widths, skeleton loading, per-page browser titles, friendly error and 404 pages
- **Demo mode:** a read-only public deployment

## 🔐 Roles

| Role   | Can do                                                                                  |
| ------ | --------------------------------------------------------------------------------------- |
| owner  | Everything: users, roles, hotel settings, plus all staff actions                        |
| staff  | Create, edit and delete bookings, cabins, guests and restaurant charges. Settings: read |
| viewer | Read only                                                                               |

A person who can sign in but has no role sees "You don't have access yet".

How it is enforced:

- **Database:** the `staff_roles` table holds each user's role and cannot be written through the API. Row Level Security policies on every table (and on Storage) call `current_app_role()`, which reads the role on each request, so a changed role applies at once.
- **Edge Function `admin-users`:** the only code that uses the `service_role` key, taken from the function's own environment. It checks on the server that the caller is an owner and refuses to change, reset or remove the caller's own account.
- **Interface:** buttons and pages you may not use are hidden. This is for comfort, not protection.

## 🛠️ Tech stack

| Area         | Tools                                                 |
| ------------ | ----------------------------------------------------- |
| UI           | React 19 with React Compiler, TypeScript 5.9 (strict) |
| Build        | Vite 8                                                |
| Routing      | React Router 7                                        |
| Server state | TanStack Query 5                                      |
| Forms        | React Hook Form 7                                     |
| Styling      | styled-components 6                                   |
| Charts       | Recharts 3                                            |
| Backend      | Supabase (Postgres, Auth, Storage, Edge Functions)    |
| Other        | date-fns 4, jsPDF 4, react-hot-toast, react-icons     |
| Code quality | ESLint 10 (with React Compiler rules), GitHub Actions |

## 🏗️ Project structure

```
src/
  features/     one folder per area: bookings, cabins, guests, users, ...
                (components, hooks and the table/form of that area together)
  ui/
    primitives/ Button, Heading, Row, Spinner, Skeleton
    form/       Input, Select, FormRow, SearchInput, ...
    layout/     AppLayout, Sidebar, Header, AuthLayout, PageHeader
    data/       Table (compound component), Menus, Filter, SortBy, Pagination
    feedback/   Modal, ConfirmDelete, ErrorFallback, NoAccess
    access/     ProtectedRoute, RequirePermission, Can
  services/     all calls to Supabase (api*.ts)
  hooks/        shared hooks
  context/      dark mode
  config/       roles and permissions, demo mode, route titles
  types/        database types and shared types
supabase/       SQL for roles and policies, Edge Function
supabase-demo/  SQL for the separate demo project
docs/           DEPLOY.md
```

Patterns used: compound components (Table, Modal, Menus), custom hooks per query or mutation, React Query cache keys per list, container queries so tables decide card or table layout by their own width.

## 📸 Screenshots

### Login

![Login](./docs/screenshots/login-page.png)

### Dashboard (light and dark)

![Dashboard, light mode](./docs/screenshots/light-mode.png)
![Dashboard, dark mode](./docs/screenshots/dark-mode.png)

### Cabins

![Cabins](./docs/screenshots/cabins-page.png)

### Bookings

![Bookings](./docs/screenshots/bookings-page.png)

## 🚀 Getting started

Requires Node.js 22 or newer (see `.nvmrc`).

```bash
git clone https://github.com/abolfazllsadri/the-wild-oasis.git
cd the-wild-oasis
npm install
cp .env.example .env.local
```

Open `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` (your project URL and its **publishable** key).
Never put the secret / service key in a `VITE_` variable: those values are bundled into the public JavaScript.

```bash
npm run dev        # development server (http://localhost:5173)
npm run typecheck  # TypeScript check
npm run lint       # ESLint
npm run build      # production build
```

### Environment variables

| Variable            | Meaning                                                           |
| ------------------- | ----------------------------------------------------------------- |
| `VITE_SUPABASE_URL` | Supabase project URL                                              |
| `VITE_SUPABASE_KEY` | Publishable key (`sb_publishable_...`) only                       |
| `VITE_PAGE_SIZE`    | Rows per page, optional (default 10)                              |
| `VITE_DEMO_MODE`    | `true` only on the public demo site, pointing at the demo project |

## 🗄️ Supabase setup (real project)

1. Authentication: turn **off** "Allow new users to sign up" and anonymous sign-ins (staff accounts are created by an owner).
2. Keep Row Level Security on for every table.
3. SQL editor: run `supabase/roles/00_inspect_first.sql` and read it, then put your sign-in email in `supabase/roles/01_roles_and_policies.sql` (line marked `EDIT ME`) and run the whole file.
4. Deploy the Edge Function: `supabase functions deploy admin-users` (needs the Supabase CLI, `supabase login` and `supabase link`). Optionally `supabase secrets set ALLOWED_ORIGIN=https://your-admin-site.com`.
5. Authentication > URL Configuration: set the **Site URL** to your production address and add `http://localhost:5173/set-password` and `https://your-admin-site.com/set-password` to **Redirect URLs** (used by "Forgot your password?").
6. Optional: `supabase/guests_unique_email.sql` stops two guests sharing one email.

New users are created by an owner on the Users page with a temporary password that the owner shares. They can change it on the Account page.

## 🧪 Demo site (read-only)

The public demo runs on a **separate Supabase project** with invented data, so it can never reach the real hotel data. Visitors click "Explore the demo" and get their own anonymous account that can only read.

Read-only is enforced in the database (see `supabase-demo/`):

- Table privileges: signed-in visitors have `SELECT` only; `INSERT`, `UPDATE`, `DELETE` and `TRUNCATE` are revoked.
- Row Level Security: only `SELECT` policies exist; signed-out requests read nothing.
- Storage: no upload policies.
- The app also blocks writes in the browser to show a clear message. This is for convenience only.

Setup:

1. Create a new Supabase project (not the real one).
2. SQL Editor: run `supabase-demo/01_schema_and_security.sql`, then `supabase-demo/02_seed_demo_data.sql`.
3. Authentication > Sign In / Providers: turn on **Allow anonymous sign-ins**. If sign-in says sign-ups are not allowed, also turn on "Allow new users to sign up" (in this demo project only). CAPTCHA (Turnstile) is recommended.
4. Deploy a second site with:

```
VITE_DEMO_MODE=true
VITE_SUPABASE_URL=<demo project URL>
VITE_SUPABASE_KEY=<demo project publishable key>
```

Seed dates are relative to the day it runs. Run `select public.seed_demo_data();` again about once a month, or schedule it with `pg_cron`.

## 🌐 Deployment

Two sites from the same repository: the admin site (real project, `VITE_DEMO_MODE=false`) and the demo site (demo project, `VITE_DEMO_MODE=true`). `netlify.toml` sets the build, cache and security headers. Step by step and a checklist for after the first deploy: [docs/DEPLOY.md](./docs/DEPLOY.md).

## 📄 License

Personal portfolio project. Feel free to read the code and learn from it.
