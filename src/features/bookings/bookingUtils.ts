import type { BookingStatus } from '@/types';
import { differenceInCalendarDays, format, parseISO } from 'date-fns';

/**
 * Stay dates are calendar days. Only the date part is read, so the browser's
 * time zone cannot move a booking to the previous or next day.
 */
export const parseDbDate = (value: string) => parseISO(value.slice(0, 10));

export const toDbDate = (date: Date) => format(date, 'yyyy-MM-dd');

export const countNights = (start: Date, end: Date) =>
  differenceInCalendarDays(end, start);

interface PriceInput {
  numNights: number;
  numGuests: number;
  hasBreakfast: boolean;
  regularPrice: number;
  discount: number;
  breakfastPrice: number;
}

export function calcBookingPrice({
  numNights,
  numGuests,
  hasBreakfast,
  regularPrice,
  discount,
  breakfastPrice,
}: PriceInput) {
  const cabinPrice = numNights * (regularPrice - discount);
  const extrasPrice = hasBreakfast ? numNights * numGuests * breakfastPrice : 0;

  return { cabinPrice, extrasPrice, totalPrice: cabinPrice + extrasPrice };
}

/** Tag color for each booking status */
export const STATUS_TAG: Record<BookingStatus, string> = {
  unconfirmed: 'blue',
  'checked-in': 'green',
  'checked-out': 'silver',
};

/** The column is plain text in the database; unknown values count as new */
export const asStatus = (status: string | null): BookingStatus =>
  status === 'checked-in' || status === 'checked-out' ? status : 'unconfirmed';
