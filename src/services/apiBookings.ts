import type { BookingInsert, BookingStatus, BookingUpdate } from '@/types';
import { PAGE_SIZE } from '@/utils/constants';
import { getToday } from '@/utils/helpers';
import supabase from '@/services/supabase';

interface GetBookingsOptions {
  filter?: { field: 'status'; value: BookingStatus } | null;
  sortBy?: { field: 'startDate' | 'totalPrice'; direction: string };
  page?: number;
  search?: string;
}

/** Same cleaning as the guests search: these characters break `or()` syntax. */
const cleanSearch = (search: string) =>
  search.replace(/[,()%*\\]/g, ' ').trim();

/**
 * Finds bookings by guest name or email, cabin name, or booking number.
 *
 * PostgREST cannot OR conditions from two joined tables in one query, so the
 * matching guest and cabin ids are looked up first and then used in a single
 * `or()` on the bookings table. Returns null when nothing can match.
 */
async function buildSearchFilter(term: string) {
  const [guests, cabins] = await Promise.all([
    supabase
      .from('guests')
      .select('id')
      .or(`fullName.ilike.%${term}%,email.ilike.%${term}%`)
      .limit(200),
    supabase.from('cabins').select('id').ilike('name', `%${term}%`).limit(200),
  ]);

  if (guests.error || cabins.error) {
    console.error(guests.error ?? cabins.error);
    throw new Error('Bookings could not be loaded');
  }

  const conditions: string[] = [];
  if (guests.data.length)
    conditions.push(`guestId.in.(${guests.data.map((g) => g.id).join(',')})`);
  if (cabins.data.length)
    conditions.push(`cabinId.in.(${cabins.data.map((c) => c.id).join(',')})`);
  if (/^\d{1,9}$/.test(term)) conditions.push(`id.eq.${term}`);

  return conditions.length ? conditions.join(',') : null;
}

export async function getBookings({
  filter,
  sortBy,
  page,
  search = '',
}: GetBookingsOptions) {
  const term = cleanSearch(search);

  const searchFilter = term ? await buildSearchFilter(term) : undefined;
  if (searchFilter === null) return { data: [], count: 0 };

  let query = supabase
    .from('bookings')
    .select('*, cabins(name), guests(fullName, email)', { count: 'exact' });

  // SEARCH
  if (searchFilter) query = query.or(searchFilter);

  // FILTER
  if (filter) query = query.eq(filter.field, filter.value);

  // SORT
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === 'asc',
    });

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error('Bookings could not be loaded');
  }

  return { data, count };
}

export async function getBooking(id: number) {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, cabins(*), guests(*)')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    throw new Error('Booking not found');
  }

  return data;
}

/** Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
 * @param date: ISOString
 */
export async function getBookingsAfterDate(date: string) {
  const { data, error } = await supabase
    .from('bookings')
    .select('created_at, totalPrice, extrasPrice')
    .gte('created_at', date)
    .lte('created_at', getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return data;
}

/** Returns all STAYS that are were created after the given date */
export async function getStaysAfterDate(date: string) {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, guests(fullName)')
    .gte('startDate', date)
    .lte('startDate', getToday());

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return data;
}

/** Activity means that there is a check in or a check out today */
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, guests(fullName, nationality, countryFlag)')
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`,
    )
    .order('created_at');

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return data;
}

export async function getBookingCabins() {
  const { data, error } = await supabase
    .from('cabins')
    .select('id, name, regularPrice, discount, maxCapacity')
    .order('name');

  if (error) {
    console.error(error);
    throw new Error('Cabins in booking could not be loaded');
  }

  return data;
}

export async function getBookingGuests() {
  const { data, error } = await supabase.from('guests').select('id, fullName');

  if (error) {
    console.error(error);
    throw new Error('Guests in booking could not be loaded');
  }

  return data;
}

export async function createBooking(newBooking: BookingInsert) {
  const { data, error } = await supabase.from('bookings').insert([newBooking]);

  if (error) {
    console.error(error);
    throw new Error('Booking could not be created');
  }

  return data;
}

export async function updateBooking(id: number, changes: BookingUpdate) {
  const { data, error } = await supabase
    .from('bookings')
    .update(changes)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error('Booking could not be updated');
  }

  return data;
}

export async function deleteBooking(id: number) {
  // REMEMBER RLS POLICIES
  const { data, error } = await supabase.from('bookings').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Booking could not be deleted');
  }
  return data;
}

interface Stay {
  cabinId: number;
  startDate: string;
  endDate: string;
  excludeId?: number;
}

// Strict comparisons: a check-out and a check-in may share the same day
export async function isCabinBooked({
  cabinId,
  startDate,
  endDate,
  excludeId,
}: Stay) {
  let query = supabase
    .from('bookings')
    .select('id', { count: 'exact', head: true })
    .eq('cabinId', cabinId)
    .neq('status', 'checked-out')
    .lt('startDate', endDate)
    .gt('endDate', startDate);

  if (excludeId) query = query.neq('id', excludeId);

  const { count, error } = await query;

  if (error) {
    console.error(error);
    throw new Error('Cabin availability could not be checked');
  }

  return Boolean(count);
}
