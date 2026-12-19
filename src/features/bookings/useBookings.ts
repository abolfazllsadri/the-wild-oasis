import { useQueryParams } from '@/hooks/useQueryParams';
import { getBookings } from '@/services/apiBookings';
import type { BookingStatus } from '@/types';
import { PAGE_SIZE } from '@/utils/constants';
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

export function useBookings() {
  const queryClient = useQueryClient();
  const { getParam } = useQueryParams();

  // FILTER
  const filterValue = getParam('status');
  const filter =
    !filterValue || filterValue === 'all'
      ? null
      : { field: 'status' as const, value: filterValue as BookingStatus };

  // SORT
  const sortByRaw = getParam('sortBy') || 'startDate-desc';
  const [field, direction] = sortByRaw.split('-');
  const sortBy = {
    field: field as 'startDate' | 'totalPrice',
    direction: direction ?? 'desc',
  };

  // SEARCH
  const search = getParam('search') ?? '';

  // PAGINATION
  const page = !getParam('page') ? 1 : Number(getParam('page'));

  // QUERY
  const {
    isLoading,
    isPlaceholderData,
    data: { data: bookings, count } = {},
    error,
    refetch,
  } = useQuery({
    queryKey: ['bookings', filter, sortBy, page, search],
    queryFn: () => getBookings({ filter, sortBy, page, search }),
    placeholderData: keepPreviousData,
  });

  // PRE-FETCHING
  const pageCount = Math.ceil((count ?? 0) / PAGE_SIZE);

  if (page < pageCount)
    queryClient.query({
      queryKey: ['bookings', filter, sortBy, page + 1, search],
      queryFn: () => getBookings({ filter, sortBy, page: page + 1, search }),
    });

  if (page > 1)
    queryClient.query({
      queryKey: ['bookings', filter, sortBy, page - 1, search],
      queryFn: () => getBookings({ filter, sortBy, page: page - 1, search }),
    });

  return {
    isLoading,
    isPlaceholderData,
    error,
    bookings,
    count: count ?? 0,
    refetch,
    search,
  };
}
