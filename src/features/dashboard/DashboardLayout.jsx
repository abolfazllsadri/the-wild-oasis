import styled from 'styled-components';

import { useCabins } from '@/features/cabins/useCabins';
import { useRecentStays } from './useRecentStays';
import { useRecentBookings } from './useRecentBookings';
import Spinner from '@/ui/Spinner';
import Stats from './Stats';
import SalesChart from './SalesChart';
import DurationChart from './DurationChart';
import TodayActivity from '@/features/check-in-out/TodayActivity';

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;

  @media (max-width: 1200px) {
    grid-template-rows: auto 30rem auto;
  }

  @media (max-width: 1000px) {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto 30rem;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto 30rem;
    gap: 1.6rem;
  }
`;

function DashboardLayout() {
  const { bookings, isLoading } = useRecentBookings();
  const {
    confirmedStays,
    isLoading: isLoadingStays,
    numDays,
  } = useRecentStays();
  const { cabins, isLoading: isLoadingCabins } = useCabins();

  if (isLoading || isLoadingStays || isLoadingCabins) return <Spinner />;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins?.length}
      />

      <TodayActivity />
      <DurationChart confirmedStays={confirmedStays} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
