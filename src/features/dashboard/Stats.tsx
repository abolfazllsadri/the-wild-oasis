import {
  HiOutlineBriefcase as BookingsIcon,
  HiOutlineCalendarDays as CheckinsIcon,
  HiOutlineChartBar as OccupancyIcon,
  HiOutlineBanknotes as SalesIcon,
} from 'react-icons/hi2';

import { formatCurrency } from '@/utils/helpers';
import Stat from './Stat';
import type { RecentBooking, RecentStay } from './dashboard.types';

interface StatsProps {
  bookings?: RecentBooking[];
  confirmedStays?: RecentStay[];
  numDays: number;
  cabinCount?: number;
  isLoading: boolean;
}

export default function Stats({
  bookings,
  confirmedStays,
  numDays,
  cabinCount,
  isLoading,
}: StatsProps) {
  const safeBookings = bookings ?? [];
  const safeConfirmedStays = confirmedStays ?? [];

  // 1.
  const numBookings = safeBookings?.length;

  // 2.
  const sales = bookings?.reduce((acc, cur) => acc + (cur.totalPrice ?? 0), 0);

  // 3.
  const checkins = safeConfirmedStays?.length;

  // 4.
  // num checked in nights / all available nights (num days * num cabins)
  const availableNights = numDays * (cabinCount ?? 0);

  const occupation = availableNights
    ? (confirmedStays?.reduce((acc, cur) => acc + (cur.numNights ?? 0), 0) ??
        0) / availableNights
    : 0;

  return (
    <>
      <Stat
        title="Bookings"
        color="blue"
        icon={<BookingsIcon />}
        value={numBookings}
        isLoading={isLoading}
      />

      <Stat
        title="Sales"
        color="green"
        icon={<SalesIcon />}
        value={formatCurrency(sales)}
        isLoading={isLoading}
      />

      <Stat
        title="Check ins"
        color="indigo"
        icon={<CheckinsIcon />}
        value={checkins}
        isLoading={isLoading}
      />

      <Stat
        title="Occupancy rate"
        color="yellow"
        icon={<OccupancyIcon />}
        value={Math.round(occupation * 100) + '%'}
        isLoading={isLoading}
      />
    </>
  );
}
