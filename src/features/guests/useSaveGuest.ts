import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { saveGuest } from '@/services/apiGuests';
import type { GuestInsert } from '@/types';

export function useSaveGuest() {
  const queryClient = useQueryClient();

  const { mutate, isPending: isSaving } = useMutation({
    mutationFn: ({ guest, id }: { guest: GuestInsert; id?: number }) =>
      saveGuest(guest, id),

    onSuccess: (_, { id }) => {
      toast.success(`Guest successfully ${id ? 'updated' : 'created'}`);

      // Bookings show guest names, so they refresh too
      ['guests', 'booking-guests', 'bookings', 'booking'].forEach((key) =>
        queryClient.invalidateQueries({ queryKey: [key] }),
      );
    },

    onError: (error: Error) => toast.error(error.message),
  });

  return { saveGuest: mutate, isSaving };
}
