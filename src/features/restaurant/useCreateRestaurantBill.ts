import { createRestaurantBill } from '@/services/apiRestaurant';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCreateRestaurantBill() {
  const queryClient = useQueryClient();

  const { mutate: createBill, isPending: isCreating } = useMutation({
    mutationFn: createRestaurantBill,
    onSuccess: () => {
      toast.success('Charge added');
      queryClient.invalidateQueries({ queryKey: ['restaurant-bills'] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return { createBill, isCreating };
}
