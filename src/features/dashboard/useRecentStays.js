import { useQuery } from '@tanstack/react-query';
import { subDays } from 'date-fns';
import { useQueryParams } from '../../hooks/useQueryParams';
import { getStaysAfterDate } from '../../services/apiBookings';

export function useRecentStays() {
  const { getParam } = useQueryParams();

  const numDays = !getParam('last') ? 7 : Number(getParam('last'));
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { data: stays, isLoading } = useQuery({
    queryKey: ['stays', `last-${numDays}`],
    queryFn: () => getStaysAfterDate(queryDate),
  });

  const confirmedStays = stays?.filter(
    (stay) => stay.status === 'checked-in' || stay.status === 'checked-out',
  );

  return { isLoading, confirmedStays, numDays };
}
