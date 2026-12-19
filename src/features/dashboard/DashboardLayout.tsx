import styled from 'styled-components';

import { useCabins } from '@/features/cabins/useCabins';
import TodayActivity from '@/features/check-in-out/TodayActivity';
import DurationChart from './DurationChart';
import SalesChart from './SalesChart';
import Stats from './Stats';
import { useRecentBookings } from './useRecentBookings';
import { useRecentStays } from './useRecentStays';

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;

  @media (max-width: 1200px) {
    grid-template-rows: auto 30rem auto;
  }

  /* Boxes stack here, so every row takes its own height */
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: none;
  }

  @media (max-width: 576px) {
    gap: 1.2rem;
  }

  /* Four stat cards in two columns get too narrow on the smallest phones */
  @media (max-width: 380px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export default function DashboardLayout() {
  const { bookings, isLoading } = useRecentBookings();
  const {
    confirmedStays,
    isLoading: isLoadingStays,
    numDays,
  } = useRecentStays();
  const { cabins, isLoading: isLoadingCabins } = useCabins();

  const isPending = isLoading || isLoadingStays || isLoadingCabins;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins?.length}
        isLoading={isPending}
      />

      <TodayActivity />

      <DurationChart confirmedStays={confirmedStays} isLoading={isPending} />

      <SalesChart bookings={bookings} numDays={numDays} isLoading={isPending} />
    </StyledDashboardLayout>
  );
}
