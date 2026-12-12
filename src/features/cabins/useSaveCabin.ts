import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { createEditCabin, type CabinInput } from '@/services/apiCabins';

interface SaveCabinInput {
  id?: number;
  cabin: CabinInput;
}

export function useSaveCabin() {
  const queryClient = useQueryClient();

  const { mutate: saveCabin, isPending: isSaving } = useMutation({
    mutationFn: ({ id, cabin }: SaveCabinInput) => createEditCabin(cabin, id),

    onSuccess: (_, { id }) => {
      toast.success(`Cabin successfully ${id ? 'edited' : 'created'}`);

      queryClient.invalidateQueries({ queryKey: ['cabins'] });
    },

    onError: (error: Error) => toast.error(error.message),
  });

  return { saveCabin, isSaving };
}
