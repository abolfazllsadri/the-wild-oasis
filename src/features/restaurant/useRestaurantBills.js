import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getRestaurantBills } from '../../services/apiRestaurant';

export function useRestaurantBills() {
  const { bookingId } = useParams();

  const { data: bills, isLoading } = useQuery({
    queryKey: ['restaurant-bills'],
    queryFn: () => getRestaurantBills(bookingId),
  });

  return { bills, isLoading };
}
