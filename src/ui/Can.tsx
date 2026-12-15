import type { Permission } from '@/config/permissions';
import { usePermissions } from '@/features/authentication/useRole';

interface Props {
  permission: Permission;
  children: React.ReactNode;
}

/** Renders its children only when the signed-in user has the permission. */
export default function Can({ permission, children }: Props) {
  const { can } = usePermissions();
  return can(permission) ? <>{children}</> : null;
}
