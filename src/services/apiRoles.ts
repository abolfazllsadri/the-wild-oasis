import type { Role } from '@/config/permissions';
import supabase from '@/services/supabase';

/**
 * The signed-in user's role, or null if they have none yet.
 * RLS lets everyone read only their own row of staff_roles.
 */
export async function getMyRole(userId: string): Promise<Role | null> {
  const { data, error } = await supabase
    .from('staff_roles')
    .select('role')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error(error);
    throw new Error('Your permissions could not be loaded');
  }

  return (data?.role as Role | undefined) ?? null;
}
