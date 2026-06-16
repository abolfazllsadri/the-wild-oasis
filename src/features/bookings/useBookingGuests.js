import { useQuery } from '@tanstack/react-query';
import { getBookingGuests } from '../../services/apiBookings';

export function useBookingGuests() {
  const { data: guests, isLoading } = useQuery({
    queryKey: ['booking-guests'],
    queryFn: getBookingGuests,
  });

  return { guests, isLoading };
}
