/**
 * Who may do what. This only decides what the interface SHOWS.
 * The real checks are in the database (supabase/roles/01_roles_and_policies.sql)
 * and in the admin-users Edge Function. Keep the three in sync.
 */
export const ROLES = ['owner', 'staff', 'viewer'] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  owner: 'Owner',
  staff: 'Staff',
  viewer: 'Viewer',
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  owner: 'Everything, including users and hotel settings',
  staff: 'Manage bookings, cabins, guests and restaurant charges',
  viewer: 'View only',
};

const RULES = {
  /** Create, edit or delete bookings, cabins, guests and restaurant charges */
  write: ['owner', 'staff'],
  manageSettings: ['owner'],
  manageUsers: ['owner'],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof RULES;

export function roleCan(role: Role | null, permission: Permission): boolean {
  return role !== null && (RULES[permission] as readonly Role[]).includes(role);
}
