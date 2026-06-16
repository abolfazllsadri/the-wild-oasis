import supabase from './supabase';

export async function createRestaurantBill(newBill) {
  const { data, error } = await supabase
    .from('restaurant_bills')
    .insert([newBill]);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bill could not be created');
  }

  return data;
}

export async function getRestaurantBills(bookingId) {
  const { data, error } = await supabase
    .from('restaurant_bills')
    .select('*, bookings (id)')
    .eq('bookingId', bookingId);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bills could not be loaded');
  }

  return data;
}

export async function getRestaurantBillingGuests() {
  const { data, error } = await supabase
    .from('bookings')
    .select('id, guests(fullName)')
    .not('status', 'in', '("checked-in","unconfirmed")');

  if (error) {
    console.error(error);
    throw new Error('Guests for billing could not be loaded');
  }

  return data;
}

export async function updateRestaurantBill(id, newBill) {
  const { data, error } = await supabase
    .from('restaurant_bills')
    .update(newBill)
    .eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bill could not be updated');
  }

  return data;
}

export async function deleteRestaurantBill(id) {
  const { error } = await supabase
    .from('restaurant_bills')
    .delete()
    .eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Restaurant bill could not be deleted');
  }
}
