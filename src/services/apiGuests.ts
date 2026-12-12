import supabase from '@/services/supabase';
import { Guest, GuestInsert } from '@/types';
import { PAGE_SIZE } from '@/utils/constants';

/**
 * Commas and parentheses are part of PostgREST's `or()` syntax, and % / *
 * are wildcards, so they are removed from what the user typed.
 */
const cleanSearch = (search: string) =>
  search.replace(/[,()%*_\\]/g, ' ').trim();

export async function getGuests({
  search,
  page,
}: {
  search: string;
  page: number;
}) {
  let query = supabase
    .from('guests')
    .select('*', { count: 'exact' })
    .order('fullName', { ascending: true });

  const term = cleanSearch(search);

  if (term)
    query = query.or(
      `fullName.ilike.%${term}%,email.ilike.%${term}%,nationalID.ilike.%${term}%`,
    );

  const from = (page - 1) * PAGE_SIZE;

  const { data, error, count } = await query.range(from, from + PAGE_SIZE - 1);

  if (error) {
    console.error(error);
    throw new Error('Guests could not be loaded');
  }

  return { data: data as Guest[], count: count ?? 0 };
}

/**
 * Not atomic: two staff members saving the same email at the same moment
 * could still both pass. A unique index on guests.email would close that gap.
 */
async function assertEmailFree(email: string, excludeId?: number) {
  let query = supabase
    .from('guests')
    .select('id', { count: 'exact', head: true })
    // ilike treats _ and % as wildcards; escape them to compare literally
    .ilike('email', email.replace(/[\\%_]/g, '\\$&'));

  if (excludeId) query = query.neq('id', excludeId);

  const { count, error } = await query;

  if (error) {
    console.error(error);
    throw new Error('Guest could not be saved');
  }

  if (count) throw new Error('A guest with this email already exists');
}

export async function saveGuest(guest: GuestInsert, id?: number) {
  if (guest.email) await assertEmailFree(guest.email, id);

  const query = id
    ? supabase.from('guests').update(guest).eq('id', id)
    : supabase.from('guests').insert([guest]);

  const { error } = await query;

  if (error) {
    console.error(error);
    throw new Error(`Guest could not be ${id ? 'updated' : 'created'}`);
  }
}

/** A guest who has bookings is kept: deleting would orphan their history. */
export async function deleteGuest(id: number) {
  const { count, error: countError } = await supabase
    .from('bookings')
    .select('id', { count: 'exact', head: true })
    .eq('guestId', id);

  if (countError) {
    console.error(countError);
    throw new Error('Guest could not be deleted');
  }

  if (count)
    throw new Error(
      `This guest has ${count} booking${count === 1 ? '' : 's'} and cannot be deleted`,
    );

  const { error } = await supabase.from('guests').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Guest could not be deleted');
  }
}
