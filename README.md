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

![Login Page](./screenshots/login-page.png)

### Dashboard (Light Mode)

![Dashboard Light Mode](./screenshots/light-mode.png)

### Dashboard (Dark Mode)

![Dashboard Dark Mode](./screenshots/dark-mode.png)

### Cabins

![Cabins](./screenshots/cabins-page.png)

### Bookings

![Bookings](./screenshots/bookings-page.png)

## Getting Started

### 1. Requirements

- Node.js 22
- npm

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_or_publishable_key
```

**Security warning:**

Never expose your Supabase `service_role` key or any other secret key through a variable prefixed with `VITE_`.

Vite exposes `VITE_` variables to client-side code. Only public client keys intended for browser use should be placed there.

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.
