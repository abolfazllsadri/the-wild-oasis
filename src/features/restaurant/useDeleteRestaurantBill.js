import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteRestaurantBill } from '../../services/apiRestaurant';
import toast from 'react-hot-toast';

export function useDeleteRestaurantBill() {
  const queryClient = useQueryClient();

  const { mutate: deleteBill, isLoading } = useMutation({
    mutationFn: deleteRestaurantBill,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant-bills'] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { deleteBill, isLoading };
}
