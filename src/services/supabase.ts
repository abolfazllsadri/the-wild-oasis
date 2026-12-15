import {
  DEMO_READ_ONLY_MESSAGE,
  IS_DEMO,
  showReadOnlyToast,
} from '@/config/demo';
import type { Database } from '@/types/database.types';
import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey)
  throw new Error(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_KEY. Copy .env.example to .env and fill them in.',
  );

/**
 * Demo only. Stops every write before it leaves the browser, so visitors get
 * a clear message instead of a confusing failure.
 *
 * This is a convenience, NOT the protection: a visitor could skip it by
 * calling the API directly. The real protection is in the demo database
 * (supabase-demo/01_schema_and_security.sql), which only allows SELECT.
 */
const readOnlyFetch: typeof fetch = (input, init) => {
  const method = (init?.method ?? 'GET').toUpperCase();
  const url = typeof input === 'string' ? input : input.toString();
  const { pathname } = new URL(url);

  const isWrite =
    method !== 'GET' &&
    method !== 'HEAD' &&
    (pathname.startsWith('/rest/v1/') ||
      pathname.startsWith('/storage/v1/') ||
      pathname.startsWith('/functions/v1/') ||
      // updateUser(): name, avatar, password
      pathname === '/auth/v1/user');

  if (isWrite) {
    showReadOnlyToast();
    return Promise.reject(new Error(DEMO_READ_ONLY_MESSAGE));
  }

  return fetch(input, init);
};

const supabase = createClient<Database>(
  supabaseUrl,
  supabaseKey,
  IS_DEMO ? { global: { fetch: readOnlyFetch } } : undefined,
);

export default supabase;
