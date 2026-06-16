import { useQuery } from '@tanstack/react-query';
import { getRestaurantBillingGuests } from '../../services/apiRestaurant';

export function useRestaurantGuests() {
  const { data: guests, isLoading } = useQuery({
    queryKey: ['restaurant-guests'],
    queryFn: getRestaurantBillingGuests,
  });

  return { guests, isLoading };
}
