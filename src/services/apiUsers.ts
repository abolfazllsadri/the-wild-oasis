import { FunctionsHttpError } from '@supabase/supabase-js';

import type { Role } from '@/config/permissions';
import supabase from '@/services/supabase';

export interface StaffUser {
  id: string;
  email: string;
  fullName: string;
  /** null = can sign in but has no access yet */
  role: Role | null;
  createdAt: string | null;
  lastSignInAt: string | null;
  isYou: boolean;
}

/**
 * Every user action goes through the admin-users Edge Function. It checks on
 * the server that the caller is an owner, and it is the only code that holds
 * the service_role key. The browser never sees that key.
 */
async function callAdminUsers<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke('admin-users', {
    body,
  });

  if (error) {
    let message = 'The request failed. Try again.';
    // The function answers with { error: "..." } and a status code
    if (error instanceof FunctionsHttpError) {
      try {
        const payload = await error.context.json();
        if (typeof payload?.error === 'string') message = payload.error;
      } catch {
        /* keep the generic message */
      }
    }

    throw new Error(message);
  }

  return data.data as T;
}

export const getUsers = () => callAdminUsers<StaffUser[]>({ action: 'list' });

export const createUser = (input: {
  fullName: string;
  email: string;
  password: string;
  role: Role;
}) => callAdminUsers<{ id: string }>({ action: 'create', ...input });

export const changeUserRole = (input: { userId: string; role: Role }) =>
  callAdminUsers<{ id: string; role: Role }>({ action: 'setRole', ...input });

export const resetUserPassword = (input: {
  userId: string;
  password: string;
}) => callAdminUsers<{ id: string }>({ action: 'resetPassword', ...input });

export const removeUser = (userId: string) =>
  callAdminUsers<{ id: string }>({ action: 'remove', userId });
