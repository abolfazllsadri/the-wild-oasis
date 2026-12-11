import supabase from '@/services/supabase';
import type { TablesInsert } from '@/types/database.types';

export async function createRestaurantBill(
  bill: TablesInsert<'restaurant_bills'>,
) {
  const { error } = await supabase.from('restaurant_bills').insert([bill]);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bill could not be created');
  }
}

export async function getRestaurantBills(bookingId: number) {
  const { data, error } = await supabase
    .from('restaurant_bills')
    .select('*')
    .eq('bookingId', bookingId)
    .order('created_at');

  if (error) {
    console.error(error);
    throw new Error('Restaurant bills could not be loaded');
  }

  return data;
}

// Only guests who are currently staying can be charged
export async function getRestaurantBillingGuests() {
  const { data, error } = await supabase
    .from('bookings')
    .select('id, guests(fullName), cabins(name)')
    .eq('status', 'checked-in');

  if (error) {
    console.error(error);
    throw new Error('Guests for billing could not be loaded');
  }

  return data;
}

export async function deleteRestaurantBill(id: number) {
  const { error } = await supabase
    .from('restaurant_bills')
    .delete()
    .eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bill could not be deleted');
  }
}
