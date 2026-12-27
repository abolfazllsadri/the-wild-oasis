/**
 * Request logic for the admin-users Edge Function.
 *
 * Kept free of Deno-only APIs so it can be unit tested with a fake client.
 * `index.ts` wires it to the real Supabase admin client.
 *
 * Security model:
 *  - The caller's token is verified by Supabase Auth (getUser).
 *  - The caller must be an owner in public.staff_roles, checked live on every
 *    request (never trusted from the token or the request body).
 *  - Nobody can change, reset or remove their own account here.
 */

export const ROLES = ['owner', 'staff', 'viewer'] as const;
export type Role = (typeof ROLES)[number];

type AuthUser = {
  id: string;
  email?: string;
  created_at?: string;
  last_sign_in_at?: string | null;
  user_metadata?: Record<string, unknown>;
};

type Result<T = unknown> = Promise<{
  data: T;
  error: { message: string } | null;
}>;

/** The small part of the Supabase admin client this function needs. */
export type AdminClient = {
  auth: {
    getUser(token: string): Result<{ user: AuthUser | null }>;
    admin: {
      listUsers(p: {
        page: number;
        perPage: number;
      }): Result<{ users: AuthUser[] }>;
      getUserById(id: string): Result<{ user: AuthUser | null }>;
      createUser(p: Record<string, unknown>): Result<{ user: AuthUser | null }>;

      updateUserById(id: string, p: Record<string, unknown>): Result<unknown>;
      deleteUser(id: string): Result<unknown>;
    };
  };
  from(table: 'staff_roles'): {
    select(columns: string): Result<{ user_id: string; role: Role }[]> & {
      eq(
        column: string,
        value: string,
      ): { maybeSingle(): Result<{ role: Role } | null> };
    };
    upsert(row: Record<string, unknown>): Result<unknown>;
  };
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const fail = (status: number, message: string): never => {
  throw new HttpError(status, message);
};

const isRole = (value: unknown): value is Role =>
  typeof value === 'string' && (ROLES as readonly string[]).includes(value);

function requireId(value: unknown): string {
  if (typeof value !== 'string' || !UUID.test(value))
    fail(400, 'Invalid user id');
  return value as string;
}

function requirePassword(value: unknown): string {
  if (typeof value !== 'string' || value.length < 8 || value.length > 72)
    fail(400, 'Password must be 8 to 72 characters');
  return value as string;
}

export function createHandler(admin: AdminClient, allowedOrigin = '*') {
  const cors = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers':
      'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });

  async function roleOf(userId: string): Promise<Role | null> {
    const { data, error } = await admin
      .from('staff_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data?.role ?? null;
  }

  async function listUsers(callerId: string) {
    const [{ data: auth, error }, { data: roles, error: rolesError }] =
      await Promise.all([
        admin.auth.admin.listUsers({ page: 1, perPage: 200 }),
        admin.from('staff_roles').select('user_id, role'),
      ]);
    if (error || rolesError) throw new Error((error ?? rolesError)!.message);

    const roleById = new Map(roles.map((r) => [r.user_id, r.role]));
    return auth.users
      .map((u) => ({
        id: u.id,
        email: u.email ?? '',
        fullName: String(u.user_metadata?.fullName ?? ''),
        role: roleById.get(u.id) ?? null,
        createdAt: u.created_at ?? null,
        lastSignInAt: u.last_sign_in_at ?? null,
        isYou: u.id === callerId,
      }))
      .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  }

  async function createUser(body: Record<string, unknown>) {
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim() : '';
    if (!EMAIL.test(email) || email.length > 254)
      fail(400, 'Enter a valid email address');
    if (fullName.length < 2 || fullName.length > 80)
      fail(400, 'Enter the full name (2 to 80 characters)');
    if (!isRole(body.role)) fail(400, 'Choose a role');
    const password = requirePassword(body.password);

    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { fullName, avatar: '' },
    });
    if (error || !data.user)
      fail(
        400,
        /already|registered|exists/i.test(error?.message ?? '')
          ? 'A user with this email already exists'
          : 'The user could not be created',
      );

    const user = data.user as AuthUser;
    const { error: roleError } = await admin
      .from('staff_roles')
      .upsert({ user_id: user.id, role: body.role });
    if (roleError) {
      // A user without a role cannot do anything, but do not leave it behind
      await admin.auth.admin.deleteUser(user.id);
      throw new Error(roleError.message);
    }
    return { id: user.id };
  }

  async function setRole(callerId: string, body: Record<string, unknown>) {
    const userId = requireId(body.userId);
    if (!isRole(body.role)) fail(400, 'Choose a role');
    if (userId === callerId) fail(403, 'You cannot change your own role');
    await requireExistingUser(userId);

    const { error } = await admin.from('staff_roles').upsert({
      user_id: userId,
      role: body.role,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
    return { id: userId, role: body.role };
  }

  async function resetPassword(
    callerId: string,
    body: Record<string, unknown>,
  ) {
    const userId = requireId(body.userId);
    const password = requirePassword(body.password);
    if (userId === callerId)
      fail(403, 'Change your own password from the Account page');
    await requireExistingUser(userId);

    const { error } = await admin.auth.admin.updateUserById(userId, {
      password,
    });
    if (error) throw new Error(error.message);
    return { id: userId };
  }

  async function removeUser(callerId: string, body: Record<string, unknown>) {
    const userId = requireId(body.userId);
    if (userId === callerId) fail(403, 'You cannot remove your own account');
    await requireExistingUser(userId);

    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) throw new Error(error.message);
    return { id: userId };
  }

  async function requireExistingUser(userId: string) {
    const { data } = await admin.auth.admin.getUserById(userId);
    if (!data?.user) fail(404, 'User not found');
  }

  return async function handle(req: Request): Promise<Response> {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
    if (req.method !== 'POST')
      return json({ error: 'Method not allowed' }, 405);

    try {
      // 1. Who is calling?
      const token = (req.headers.get('Authorization') ?? '').replace(
        /^Bearer\s+/i,
        '',
      );
      if (!token) fail(401, 'You are not signed in');
      const { data: auth, error: authError } = await admin.auth.getUser(token);
      if (authError || !auth.user)
        fail(401, 'Your session has expired. Sign in again.');
      const caller = auth.user as AuthUser;

      // 2. Are they an owner right now?
      if ((await roleOf(caller.id)) !== 'owner')
        fail(403, 'Only owners can manage users');

      // 3. Do what they asked
      let body: Record<string, unknown>;
      try {
        body = await req.json();
      } catch {
        return json({ error: 'Invalid request' }, 400);
      }

      switch (body.action) {
        case 'list':
          return json({ data: await listUsers(caller.id) });
        case 'create':
          return json({ data: await createUser(body) }, 201);
        case 'setRole':
          return json({ data: await setRole(caller.id, body) });
        case 'resetPassword':
          return json({ data: await resetPassword(caller.id, body) });
        case 'remove':
          return json({ data: await removeUser(caller.id, body) });
        default:
          return json({ error: 'Unknown action' }, 400);
      }
    } catch (err) {
      if (err instanceof HttpError)
        return json({ error: err.message }, err.status);
      // Details stay in the function logs, not in the response
      console.error(err);
      return json({ error: 'Something went wrong. Try again.' }, 500);
    }
  };
}
