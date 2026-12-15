/**
 * Supabase Edge Function: admin-users
 *
 * Lets an owner list, create, re-role, reset the password of and remove
 * dashboard users. It is the ONLY place that uses the service_role key. That
 * key comes from the function's environment and is never sent to the browser.
 *
 * Deploy:  supabase functions deploy admin-users
 * Optional secret: supabase secrets set ALLOWED_ORIGIN=https://your-admin-site.com
 */
import { createClient } from 'npm:@supabase/supabase-js@2';
import { createHandler, type AdminClient } from './handler.ts';

function serviceKey(): string {
  const legacy = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (legacy) return legacy;
  const secrets = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');
  if (secrets.default) return secrets.default;
  throw new Error('No service key available in the function environment');
}

const admin = createClient(Deno.env.get('SUPABASE_URL')!, serviceKey(), {
  auth: { autoRefreshToken: false, persistSession: false },
});

Deno.serve(
  createHandler(
    admin as unknown as AdminClient,
    Deno.env.get('ALLOWED_ORIGIN') ?? '*',
  ),
);
