import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getBooking, updateBooking } from '../../services/apiBookings';
import { getRestaurantBills } from '../../services/apiRestaurant';
import { createInvoicePdf } from '../../utils/createInvoicePdf';
import toast from 'react-hot-toast';

export function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isLoading: isCheckingOut } = useMutation({
    mutationKey: ['booking'],
    mutationFn: (bookingId) =>
      updateBooking(bookingId, { status: 'checked-out' }),

    onSuccess: async (booking) => {
      const [fullBooking, bills] = await Promise.all([
        getBooking(booking.id),
        getRestaurantBills(booking.id),
      ]);

      createInvoicePdf(fullBooking, bills);

      toast.success(`Booking #${booking.id} successfully checked out`);
      queryClient.invalidateQueries({ active: true });
    },

    onError: (error) => toast.error('There was an error while checking out'),
  });

  return { checkout, isCheckingOut };
}
