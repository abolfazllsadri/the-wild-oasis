import { useQueryParams } from '@/hooks/useQueryParams';
import { getBookings } from '@/services/apiBookings';
import type { BookingStatus } from '@/types';
import { PAGE_SIZE } from '@/utils/constants';
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useEffect } from 'react';

const toFilter = (value: string | null | undefined) =>
  !value || value === 'all'
    ? null
    : { field: 'status' as const, value: value as BookingStatus };

function toSort(raw: string) {
  const [field, direction] = raw.split('-');

  return {
    field: field as 'startDate' | 'totalPrice',
    direction: direction ?? 'desc',
  };
}

export function useBookings() {
  const queryClient = useQueryClient();
  const { getParam } = useQueryParams();

  // FILTER
  const filterValue = getParam('status');
  const filter = toFilter(filterValue);

  // SORT
  const sortByRaw = getParam('sortBy') || 'startDate-desc';
  const sortBy = toSort(sortByRaw);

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

  useEffect(() => {
    const noop = () => {};
    const filter = toFilter(filterValue);
    const sortBy = toSort(sortByRaw);

    const prefetch = (target: number) =>
      queryClient
        .query({
          queryKey: ['bookings', filter, sortBy, target, search],
          queryFn: () => getBookings({ filter, sortBy, page: target, search }),
        })
        .catch(noop);

    if (page < pageCount) prefetch(page + 1);
    if (page > 1) prefetch(page - 1);
  }, [queryClient, page, pageCount, search, filterValue, sortByRaw]);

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
