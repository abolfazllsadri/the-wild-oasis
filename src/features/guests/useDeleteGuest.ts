import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { deleteGuest as deleteGuestApi } from '@/services/apiGuests';

export function useDeleteGuest() {
  const queryClient = useQueryClient();

  const { mutate: deleteGuest, isPending: isDeleting } = useMutation({
    mutationFn: deleteGuestApi,

    onSuccess: () => {
      toast.success('Guest successfully deleted');

      ['guests', 'booking-guests'].forEach((key) =>
        queryClient.invalidateQueries({ queryKey: [key] }),
      );
    },

    onError: (error: Error) => toast.error(error.message),
  });

  return { deleteGuest, isDeleting };
}
