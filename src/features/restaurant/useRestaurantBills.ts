import { getRestaurantBills } from '@/services/apiRestaurant';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';

export function useRestaurantBills() {
  const { bookingId } = useParams();

  const { data: bills, isLoading } = useQuery({
    queryKey: ['restaurant-bills', bookingId],
    queryFn: () => getRestaurantBills(Number(bookingId)),
  });

  return { bills, isLoading };
}
