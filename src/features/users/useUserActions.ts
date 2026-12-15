import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import {
  changeUserRole,
  createUser,
  removeUser,
  resetUserPassword,
} from '@/services/apiUsers';

/** One mutation with the toast and refresh every user action shares. */
function useUserMutation<TInput>(
  mutationFn: (input: TInput) => Promise<unknown>,
  successMessage: string,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(successMessage);

      queryClient.invalidateQueries({ queryKey: ['staff-users'] });
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export const useCreateUser = () =>
  useUserMutation(createUser, 'User created. Share the password with them.');

export const useChangeRole = () =>
  useUserMutation(changeUserRole, 'Role updated');

export const useResetPassword = () =>
  useUserMutation(resetUserPassword, 'Password changed');

export const useRemoveUser = () => useUserMutation(removeUser, 'User removed');
