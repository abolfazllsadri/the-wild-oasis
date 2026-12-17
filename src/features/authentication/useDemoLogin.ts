import { loginAsDemo } from '@/services/apiAuth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export function useDemoLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: startDemo, isPending } = useMutation({
    mutationFn: loginAsDemo,
    onSuccess: ({ user }) => {
      queryClient.setQueryData(['user'], user);
      navigate('/dashboard', { replace: true });
    },
    onError: (error: Error) => {
      console.error(error.message);
      toast.error('The demo could not be started. Please try again.');
    },
  });

  return { startDemo, isPending };
}
