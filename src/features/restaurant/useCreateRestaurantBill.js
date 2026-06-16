import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createRestaurantBill } from '../../services/apiRestaurant';
import toast from 'react-hot-toast';

export function useCreateRestaurantBill() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: createBill, isLoading: isCreating } = useMutation({
    mutationFn: createRestaurantBill,
    onSuccess: () => {
      toast.success('Restaurant bill successfully created');
      queryClient.invalidateQueries({ queryKey: ['restaurant-bills'] });
      navigate('/dashboard');
    },
    onError: (error) => toast.error(error.message),
  });

  return { createBill, isCreating };
}
