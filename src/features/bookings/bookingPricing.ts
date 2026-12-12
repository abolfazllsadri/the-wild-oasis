import type { Booking, Cabin, Settings } from '@/types';

import type { BookingFormValues } from './bookingForm.types';
import { calcBookingPrice, countNights } from './bookingUtils';

/** The form only loads these cabin columns. */
type BookingCabin = Pick<Cabin, 'regularPrice' | 'discount' | 'maxCapacity'>;

export type BookingPrice = ReturnType<typeof calcBookingPrice>;

/**
 * Works out nights and price for the current form values.
 * When editing, if nothing that affects the price changed, the stored price
 * is kept, so fixing a note never reprices a booking with today's rates.
 */
export function getBookingQuote({
  booking,
  values,
  cabin,
  settings,
}: {
  booking?: Booking;
  values: BookingFormValues;
  cabin?: BookingCabin;
  settings: Settings;
}): { numNights: number; price: BookingPrice | null } {
  const numNights =
    values.startDate && values.endDate
      ? countNights(values.startDate, values.endDate)
      : 0;

  const numGuests = Number(values.numGuests);

  const keepsStoredPrice =
    booking?.totalPrice != null &&
    booking.cabinId === Number(values.cabinId) &&
    booking.numNights === numNights &&
    booking.numGuests === numGuests &&
    booking.hasBreakfast === values.hasBreakfast;

  if (keepsStoredPrice)
    return {
      numNights,
      price: {
        cabinPrice: booking.cabinPrice ?? 0,
        extrasPrice: booking.extrasPrice ?? 0,
        totalPrice: booking.totalPrice ?? 0,
      },
    };

  if (!cabin || numNights < 1) return { numNights, price: null };

  return {
    numNights,
    price: calcBookingPrice({
      numNights,
      numGuests,
      hasBreakfast: values.hasBreakfast,
      regularPrice: cabin.regularPrice ?? 0,
      discount: cabin.discount ?? 0,
      breakfastPrice: settings.breakfastPrice ?? 0,
    }),
  };
}
