import { useQuery } from '@tanstack/react-query';
import { getBookingCabins } from '../../services/apiBookings';

export function useBookingCabins() {
  const { data: cabins, isLoading } = useQuery({
    queryKey: ['booking-cabins'],
    queryFn: getBookingCabins,
  });

  return { cabins, isLoading };
}
