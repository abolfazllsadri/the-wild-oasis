import type { getBooking, getBookings } from '@/services/apiBookings';

/** One booking with its cabin and guest, as the detail pages load it */
export type BookingDetailData = Awaited<ReturnType<typeof getBooking>>;

/** One row of the bookings list (cabin name and guest name/email only) */
export type BookingListItem = Awaited<
  ReturnType<typeof getBookings>
>['data'][number];
