import type { Booking } from '@/types';
import type { BookingFormValues } from './bookingForm.types';
import type { BookingPrice } from './bookingPricing';

import { parseDbDate, toDbDate } from './bookingUtils';

/** DB row -> form fields (empty values for a new booking). */
export function toFormValues(booking?: Booking): BookingFormValues {
  return {
    cabinId: String(booking?.cabinId ?? ''),
    guestId: String(booking?.guestId ?? ''),
    startDate: booking?.startDate ? parseDbDate(booking.startDate) : null,
    endDate: booking?.endDate ? parseDbDate(booking.endDate) : null,
    numGuests: booking?.numGuests ?? 1,
    hasBreakfast: booking?.hasBreakfast ?? false,
    observations: booking?.observations ?? '',
  };
}

/** Form fields -> DB payload. Dates must be chosen before calling. */
export function toBookingPayload(
  data: BookingFormValues & { startDate: Date; endDate: Date },
  numNights: number,
  price: BookingPrice,
) {
  return {
    cabinId: Number(data.cabinId),
    guestId: Number(data.guestId),
    startDate: toDbDate(data.startDate),
    endDate: toDbDate(data.endDate),
    numNights,
    numGuests: Number(data.numGuests),
    hasBreakfast: data.hasBreakfast,
    observations: data.observations.trim(),
    ...price,
  };
}
