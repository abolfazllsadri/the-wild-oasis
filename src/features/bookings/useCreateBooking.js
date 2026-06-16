import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createBooking as createBookingApi } from '../../services/apiBookings';
import toast from 'react-hot-toast';

export function useCreateBooking() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: createBooking, isPending: isCreating } = useMutation({
    mutationKey: ['bookings'],
    mutationFn: (newBooking) => createBookingApi(newBooking),
    onSuccess: () => {
      toast.success('New booking successfully created');
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      navigate('/dashboard');
    },
    onError: (error) => toast.error(error.message),
  });

  return { createBooking, isCreating };
}
