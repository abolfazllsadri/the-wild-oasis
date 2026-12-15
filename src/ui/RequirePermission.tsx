import { Navigate } from 'react-router-dom';

import type { Permission } from '@/config/permissions';
import { usePermissions } from '@/features/authentication/useRole';

interface Props {
  permission: Permission;
  children: React.ReactNode;
}

/** Route guard: sends people without the permission back to the dashboard. */
export default function RequirePermission({ permission, children }: Props) {
  const { can } = usePermissions();

  return can(permission) ? (
    <>{children}</>
  ) : (
    <Navigate to="/dashboard" replace />
  );
}
