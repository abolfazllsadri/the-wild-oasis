import { useQuery } from '@tanstack/react-query';

import { IS_DEMO } from '@/config/demo';
import { roleCan, type Permission, type Role } from '@/config/permissions';
import { getMyRole } from '@/services/apiRoles';
import { useUser } from './useUser';

/**
 * The role of the signed-in user.
 * The demo site is a separate project without roles: everyone there is a viewer.
 */
export function useRole() {
  const { user } = useUser();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['role', user?.id],
    queryFn: () => getMyRole(user!.id),
    enabled: !IS_DEMO && Boolean(user?.id),
    staleTime: 60_000,
  });

  const role: Role | null = IS_DEMO ? 'viewer' : (data ?? null);

  return { role, isLoading, isError, refetch };
}

export function usePermissions() {
  const { role, isLoading } = useRole();

  return {
    role,
    isLoading,
    can: (permission: Permission) => roleCan(role, permission),
  };
}
