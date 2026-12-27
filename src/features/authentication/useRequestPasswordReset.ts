import { requestPasswordReset } from '@/services/apiAuth';
import { useMutation } from '@tanstack/react-query';

/** Asks Supabase to email a link that opens /set-password. */
export function useRequestPasswordReset() {
  const {
    mutate: requestReset,
    isPending,
    isSuccess: isSent,
  } = useMutation({
    mutationFn: requestPasswordReset,
  });

  return { requestReset, isPending, isSent };
}
