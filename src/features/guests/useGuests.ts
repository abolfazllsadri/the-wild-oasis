import { useQuery } from '@tanstack/react-query';

import { useQueryParams } from '@/hooks/useQueryParams';
import { getGuests } from '@/services/apiGuests';

export function useGuests() {
  const { getParam } = useQueryParams();

  const search = getParam('search') ?? '';
  const page = Number(getParam('page')) || 1;

  const { isLoading, isPreviousData, error, data, refetch } = useQuery({
    queryKey: ['guests', search, page],
    queryFn: () => getGuests({ search, page }),
    keepPreviousData: true,
  });

  return {
    guests: data?.data,
    count: data?.count ?? 0,
    isLoading,
    isPreviousData,
    error: error as Error,
    refetch,
    search,
    page,
  };
}
