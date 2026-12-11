import { deleteRestaurantBill } from '@/services/apiRestaurant';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useDeleteRestaurantBill() {
  const queryClient = useQueryClient();

  const { mutate: deleteBill, isLoading: isDeletingBill } = useMutation({
    mutationFn: deleteRestaurantBill,
    onSuccess: () => {
      toast.success('Charge removed');
      queryClient.invalidateQueries({ queryKey: ['restaurant-bills'] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return { deleteBill, isDeletingBill };
}
