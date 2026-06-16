import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { updateRestaurantBill } from '../../services/apiRestaurant';

export function useUpdateRestaurantBill() {
  const queryClient = useQueryClient();

  const { mutate: createBill, isLoading } = useMutation({
    mutationFn: ({ id, newBill }) => updateRestaurantBill(id, newBill),
    onSuccess: () => {
      toast.success('Restaurant bill successfully created');
      queryClient.invalidateQueries({ queryKey: ['restaurant-bills'] });
    },
    onError: (error) => toast.error(error.message),
  });

  return { createBill, isLoading };
}
