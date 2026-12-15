import { useQuery } from '@tanstack/react-query';

import { getUsers } from '@/services/apiUsers';

export function useUsers() {
  const { isLoading, data, error, refetch } = useQuery({
    queryKey: ['staff-users'],
    queryFn: getUsers,
  });

  return { isLoading, users: data ?? [], error, refetch };
}
