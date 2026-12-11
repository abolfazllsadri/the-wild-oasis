import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import {
  createBooking,
  isCabinBooked,
  updateBooking,
} from '@/services/apiBookings';
import type { BookingInsert } from '@/types';

interface SaveBookingInput {
  id?: number;
  booking: BookingInsert & {
    cabinId: number;
    startDate: string;
    endDate: string;
  };
}

export function useSaveBooking() {
  const queryClient = useQueryClient();

  const { mutate: saveBooking, isLoading: isSaving } = useMutation({
    mutationFn: async ({ id, booking }: SaveBookingInput) => {
      if (await isCabinBooked({ ...booking, excludeId: id }))
        throw new Error('This cabin is already booked for these dates');

      if (id) await updateBooking(id, booking);
      else
        await createBooking({
          ...booking,
          status: 'unconfirmed',
          isPaid: false,
        });
    },
    onSuccess: (_, { id }) => {
      toast.success(`Booking successfully ${id ? 'edited' : 'created'}`);
      ['bookings', 'booking', 'stays', 'today-activity'].forEach((key) =>
        queryClient.invalidateQueries({ queryKey: [key] }),
      );
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return { saveBooking, isSaving };
}
