import type { Cabin, Settings } from '@/types';

import { countNights } from './bookingUtils';

type BookingCabin = Pick<Cabin, 'maxCapacity'>;

export const getMaxGuests = (
  cabin: BookingCabin | undefined,
  settings: Settings,
) =>
  Math.min(
    cabin?.maxCapacity ?? Infinity,
    settings.maxGuestsPerBooking ?? Infinity,
  );

/**
 * Checks the stay length. Returns true or an error message, which is the
 * contract of react-hook-form's `validate`.
 * `currentNights` is the stay already saved: older bookings may break today's
 * rules and must stay editable.
 */
export function validateStay({
  startDate,
  endDate,
  settings,
  currentNights,
}: {
  startDate: Date | null;
  endDate: Date | null;
  settings: Settings;
  currentNights?: number;
}) {
  if (!startDate || !endDate) return true;

  const nights = countNights(startDate, endDate);

  if (nights < 1) return 'End date must be after the start date';

  if (nights === currentNights) return true;

  const min = settings.minBookingLength ?? 1;
  const max = settings.maxBookingLength ?? Infinity;

  if (nights < min) return `Minimum stay is ${min} nights`;

  if (nights > max) return `Maximum stay is ${max} nights`;

  return true;
}
