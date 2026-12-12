import type { Tables, TablesInsert, TablesUpdate } from './database.types';

export type Booking = Tables<'bookings'>;
export type Cabin = Tables<'cabins'>;
export type Guest = Tables<'guests'>;
export type Settings = Tables<'settings'>;
export type RestaurantBill = Tables<'restaurant_bills'>;

export type BookingStatus = 'unconfirmed' | 'checked-in' | 'checked-out';

// The column is plain text in the database, so writes are narrowed here
export type BookingInsert = Omit<TablesInsert<'bookings'>, 'status'> & {
  status?: BookingStatus;
};
export type BookingUpdate = Omit<TablesUpdate<'bookings'>, 'status'> & {
  status?: BookingStatus;
};

export type CabinInsert = TablesInsert<'cabins'>;
export type GuestInsert = TablesInsert<'guests'>;
