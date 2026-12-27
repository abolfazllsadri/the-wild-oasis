import supabase, { supabaseUrl } from '@/services/supabase';
import type { UserAttributes } from '@supabase/supabase-js';

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  return data;
}

/**
 * Demo only: gives each visitor their own throwaway account (no shared
 * password that someone could change). Needs "Allow anonymous sign-ins"
 * in the demo project's Auth settings.
 */
export async function loginAsDemo() {
  const { data, error } = await supabase.auth.signInAnonymously({
    options: { data: { fullName: 'Demo visitor', avatar: '' } },
  });

  if (error) throw new Error(error.message);

  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data?.user;
}

/** Updates the password OR the name, and optionally uploads a new avatar. */
export async function updateCurrentUser({
  password,
  fullName,
  avatar,
}: {
  password?: string;
  fullName?: string;
  avatar?: File | null;
}) {
  // 1. Update password OR fullName
  let updateData: UserAttributes = {};
  if (password) updateData = { password };
  if (fullName) updateData = { data: { fullName } };

  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) throw new Error(error.message);
  if (!avatar) return data;

  // 2. Upload the avatar image
  const fileName = `avatar-${data.user.id}-${Math.random()}`;

  const { error: storageError } = await supabase.storage
    .from('avatars')
    .upload(fileName, avatar);

  if (storageError) throw new Error(storageError.message);

  // 3. Update avatar in the user
  const { data: updatedUser, error: error2 } = await supabase.auth.updateUser({
    data: {
      avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
    },
  });

  if (error2) throw new Error(error2.message);
  return updatedUser;
}

/**
 * Emails a link that signs the person in and opens /set-password.
 * The address must be listed under Auth > URL Configuration > Redirect URLs.
 * Errors are not shown on purpose: the page always says "if an account
 * exists...", so nobody can use it to find out which emails are registered.
 */
export async function requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/set-password`,
  });

  if (error) throw new Error(error.message);
}
