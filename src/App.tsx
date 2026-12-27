import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import { DarkModeProvider } from '@/context/DarkModeContext';
import GlobalStyles from '@/styles/GlobalStyles';
import ProtectedRoute from '@/ui/access/ProtectedRoute';
import RequirePermission from '@/ui/access/RequirePermission';
import AppLayout from '@/ui/layout/AppLayout';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import Login from '@/pages/Login';
import PageNotFound from '@/pages/PageNotFound';
import SetPassword from '@/pages/SetPassword';
import RouteTitle from '@/ui/layout/RouteTitle';

// Lazy load pages only when they are needed
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Bookings = lazy(() => import('./pages/Bookings'));
const Booking = lazy(() => import('./pages/Booking'));
const Checkin = lazy(() => import('./pages/Checkin'));
const Cabins = lazy(() => import('./pages/Cabins'));
const Users = lazy(() => import('./pages/Users'));
const Settings = lazy(() => import('./pages/Settings'));
const Account = lazy(() => import('./pages/Account'));
const Restaurant = lazy(() => import('./pages/Restaurant'));
const Guests = lazy(() => import('./pages/Guests'));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 0, retry: 1 } },
});

export default function App() {
  const isDesktop = useMediaQuery('(min-width: 769px)');
  const showDevtools = import.meta.env.DEV && isDesktop;

  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        {showDevtools && <ReactQueryDevtools initialIsOpen={false} />}

        <GlobalStyles />

        <BrowserRouter>
          <RouteTitle />

          <Routes>
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="bookings/:bookingId" element={<Booking />} />
              <Route
                path="restaurant"
                element={
                  <RequirePermission permission="write">
                    <Restaurant />
                  </RequirePermission>
                }
              />
              <Route
                path="checkin/:bookingId"
                element={
                  <RequirePermission permission="write">
                    <Checkin />
                  </RequirePermission>
                }
              />
              <Route path="cabins" element={<Cabins />} />
              <Route path="guests" element={<Guests />} />
              <Route
                path="users"
                element={
                  <RequirePermission permission="manageUsers">
                    <Users />
                  </RequirePermission>
                }
              />
              <Route path="settings" element={<Settings />} />
              <Route path="account" element={<Account />} />
            </Route>

            <Route path="login" element={<Login />} />
            <Route path="set-password" element={<SetPassword />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: '8px' }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 5000,
            },
            style: {
              fontSize: '16px',
              maxWidth: '500px',
              padding: '16px 24px',
              backgroundColor: 'var(--color-grey-0)',
              color: 'var(--color-grey-700)',
            },
          }}
        />
      </QueryClientProvider>
    </DarkModeProvider>
  );
}
