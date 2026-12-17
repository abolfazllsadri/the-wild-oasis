import { getCabins } from '@/services/apiCabins';
import { useQuery } from '@tanstack/react-query';

export function useCabins() {
  const {
    isLoading,
    data: cabins,
    error,
    refetch,
  } = useQuery({
    queryKey: ['cabins'],
    queryFn: getCabins,
  });

  return { isLoading, error, cabins, refetch };
}
