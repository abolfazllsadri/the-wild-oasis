import { downloadInvoice } from '@/features/bookings/downloadInvoice';
import { updateBooking } from '@/services/apiBookings';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isPending: isCheckingOut } = useMutation({
    // isPaid: the desk confirms any open amount before checking out
    mutationFn: (bookingId: number) =>
      updateBooking(bookingId, { status: 'checked-out', isPaid: true }),

    onSuccess: async ({ id }) => {
      toast.success(`Booking #${id} successfully checked out`);
      queryClient.invalidateQueries();

      // The check-out already succeeded, so a PDF failure is reported apart
      try {
        await downloadInvoice(id);
      } catch (error) {
        console.error(error);
        toast.error('Invoice failed. Download it from the booking page.');
      }
    },

    onError: () => toast.error('There was an error while checking out'),
  });

  return { checkout, isCheckingOut };
}
