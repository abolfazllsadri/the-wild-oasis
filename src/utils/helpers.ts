import { format, formatDistance, parseISO } from 'date-fns';
import { differenceInDays } from 'date-fns/esm';

/** This function work for both Date objects and strings (which come from Supabase) */
export const subtractDates = (
  dateStr1: string | Date,
  dateStr2: string | Date,
) => differenceInDays(parseISO(String(dateStr1)), parseISO(String(dateStr2)));

export const formatDistanceFromNow = (dateStr: string | null | undefined) =>
  dateStr
    ? formatDistance(parseISO(dateStr), new Date(), {
        addSuffix: true,
      })
        .replace('about ', '')
        .replace(/^in /, 'In ')
    : '—';

/**
 * The local calendar day written as a UTC timestamp, which is how stay dates
 * are stored. Converting the current instant to UTC would give yesterday
 * between midnight and 03:30 in Tehran.
 */
export const getToday = (options: { end?: boolean } = {}) => {
  const day = format(new Date(), 'yyyy-MM-dd');
  return `${day}T${options.end ? '23:59:59.999' : '00:00:00.000'}Z`;
};

/** Formats a database timestamp; nullable columns show a dash. */
export const formatDate = (
  value: string | null | undefined,
  pattern: string,
) => (value ? format(new Date(value), pattern) : '—');

/** The database columns are nullable; a missing amount shows as $0.00 */
export const formatCurrency = (value: number | null | undefined) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' }).format(
    value ?? 0,
  );

export const calcRestaurantTotal = (
  bills: { amount: number | null }[] = [],
) => {
  return bills.reduce((sum, bill) => sum + (bill.amount ?? 0), 0);
};
