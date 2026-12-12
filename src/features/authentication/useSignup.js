import { signup as signupApi } from '@/services/apiAuth';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useSignup() {
  const { mutate: signup, isLoading } = useMutation({
    mutationFn: ({ fullName, email, password }) =>
      signupApi({ fullName, email, password }),

    onSuccess: (user) =>
      toast.success(
        "Account successfully created! Please verify the new account from the user's email address.",
      ),
    onError: (error) => toast.error(error.message),
  });

  return { signup, isLoading };
}
