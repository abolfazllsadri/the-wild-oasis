import type {
  getBookingsAfterDate,
  getStaysAfterDate,
} from '@/services/apiBookings';

/** Bookings created in the selected period (money fields only) */
export type RecentBooking = Awaited<
  ReturnType<typeof getBookingsAfterDate>
>[number];

/** Stays that started in the selected period */
export type RecentStay = Awaited<ReturnType<typeof getStaysAfterDate>>[number];
