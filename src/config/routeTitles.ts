import { matchPath } from 'react-router';

export const APP_NAME = 'The Wild Oasis';

type Params = Record<string, string | undefined>;

/**
 * Tab titles by URL. They live here, not inside each (lazy-loaded) page, so
 * the title changes the moment the URL does, instead of after the page's code
 * has downloaded.
 */
const TITLES: [path: string, title: string | ((params: Params) => string)][] = [
  ['/', 'Dashboard'],
  ['/dashboard', 'Dashboard'],
  ['/bookings', 'Bookings'],
  ['/bookings/:bookingId', ({ bookingId }) => `Booking #${bookingId}`],
  ['/checkin/:bookingId', ({ bookingId }) => `Check in #${bookingId}`],
  ['/cabins', 'Cabins'],
  ['/guests', 'Guests'],
  ['/users', 'Users'],
  ['/restaurant', 'Restaurant charges'],
  ['/settings', 'Settings'],
  ['/account', 'Account'],
  ['/login', 'Log in'],
  ['/set-password', 'Choose your password'],
];

export function getRouteTitle(pathname: string): string {
  for (const [path, title] of TITLES) {
    const match = matchPath({ path, end: true }, pathname);
    if (match) return typeof title === 'function' ? title(match.params) : title;
  }
  return 'Page not found';
}
