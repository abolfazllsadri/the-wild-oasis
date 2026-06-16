import {
  HiOutlineBanknotes as SalesIcon,
  HiOutlineCalendarDays as CheckinsIcon,
  HiOutlineBriefcase as BookingsIcon,
  HiOutlineChartBar as OccupancyIcon,
} from 'react-icons/hi2';

import { formatCurrency } from '../../utils/helpers';
import Stat from './Stat';

function Stats({ bookings, confirmedStays, numDays, cabinCount }) {
  // 1.
  const numBookings = bookings?.length;

  // 2.
  const sales = bookings?.reduce((acc, cur) => acc + cur.totalPrice, 0);

  // 3.
  const checkins = confirmedStays?.length;

  // 4.
  // num checked in nights / all available nights (num days * num cabins)
  const occupation =
    confirmedStays?.reduce((acc, cur) => acc + cur.numNights, 0) /
    (numDays * cabinCount);

  return (
    <>
      <Stat
        title="Bookings"
        color="blue"
        icon={<BookingsIcon />}
        value={numBookings}
      />

      <Stat
        title="Sales"
        color="green"
        icon={<SalesIcon />}
        value={formatCurrency(sales)}
      />

      <Stat
        title="Check ins"
        color="indigo"
        icon={<CheckinsIcon />}
        value={checkins}
      />

      <Stat
        title="Occupancy rate"
        color="yellow"
        icon={<OccupancyIcon />}
        value={Math.round(occupation * 100) + '%'}
      />
    </>
  );
}

export default Stats;
