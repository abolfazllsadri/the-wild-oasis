import { eachDayOfInterval, format, isSameDay, subDays } from 'date-fns';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import styled from 'styled-components';

import { useDarkMode } from '@/context/DarkModeContext';
import Heading from '@/ui/primitives/Heading';
import { Skeleton } from '@/ui/primitives/Skeleton';
import DashboardBox from './DashboardBox';
import type { RecentBooking } from './dashboard.types';

const StyledSalesChart = styled(DashboardBox)`
  grid-column: 1 / -1;

  /* Hack to change grid line colors */
  & .recharts-cartesian-grid-horizontal line,
  & .recharts-cartesian-grid-vertical line {
    stroke: var(--color-grey-300);
  }
`;

interface Props {
  bookings?: RecentBooking[];
  numDays: number;
  isLoading: boolean;
}

export default function SalesChart({ bookings, numDays, isLoading }: Props) {
  const { isDarkMode } = useDarkMode();

  const allDates = eachDayOfInterval({
    start: subDays(new Date(), numDays - 1),
    end: new Date(),
  });

  const data = allDates.map((date) => {
    return {
      label: format(date, 'MMM dd'),
      totalSales: (bookings ?? [])
        .filter((booking) => isSameDay(date, new Date(booking.created_at)))
        .reduce((acc, cur) => acc + (cur.totalPrice ?? 0), 0),
      extrasSales: (bookings ?? [])
        .filter((booking) => isSameDay(date, new Date(booking.created_at)))
        .reduce((acc, cur) => acc + (cur.extrasPrice ?? 0), 0),
    };
  });

  const colors = isDarkMode
    ? {
        totalSales: { stroke: '#52b788', fill: '#2d6a4f' },
        extrasSales: { stroke: '#f59e0b', fill: '#b45309' },
        text: '#d3dbd1',
        background: '#161c17',
      }
    : {
        totalSales: { stroke: '#2d6a4f', fill: '#b7dcc4' },
        extrasSales: { stroke: '#b45309', fill: '#fde68a' },
        text: '#3a4136',
        background: '#fff',
      };

  return (
    <StyledSalesChart>
      <Heading as="h2">
        Sales from {format(allDates[0], 'MMM dd yyyy')} &mdash;{' '}
        {format(allDates[allDates.length - 1], 'MMM dd yyyy')}{' '}
      </Heading>

      {isLoading ? (
        <Skeleton $h="300px" />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <XAxis
              dataKey="label"
              tick={{ fill: colors.text }}
              tickLine={{ stroke: colors.text }}
            />

            <YAxis
              unit="$"
              tick={{ fill: colors.text }}
              tickLine={{ stroke: colors.text }}
            />

            <CartesianGrid strokeDasharray="4" />
            <Tooltip contentStyle={{ backgroundColor: colors.background }} />

            <Area
              dataKey="totalSales"
              type="monotone"
              stroke={colors.totalSales.stroke}
              fill={colors.totalSales.fill}
              strokeWidth={2}
              name="Total sales"
              unit="$"
            />

            <Area
              dataKey="extrasSales"
              type="monotone"
              stroke={colors.extrasSales.stroke}
              fill={colors.extrasSales.fill}
              strokeWidth={2}
              name="Extras sales"
              unit="$"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </StyledSalesChart>
  );
}
