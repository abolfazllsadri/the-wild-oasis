import Empty from '@/ui/Empty';
import ErrorState from '@/ui/ErrorState';
import Menus from '@/ui/Menus';
import Pagination, { PaginationSkeleton } from '@/ui/Pagination';
import Table from '@/ui/Table';
import { PAGE_SIZE } from '@/utils/constants';
import BookingRow from './BookingRow';
import { useBookings } from './useBookings';

export default function BookingTable() {
  const { bookings, isLoading, isPreviousData, count, error, refetch, search } =
    useBookings();

  if (error) return <ErrorState resourceName="bookings" onRetry={refetch} />;

  if (!isLoading && !bookings?.length)
    return (
      <Empty
        resourceName={search ? `bookings matching “${search}”` : 'bookings'}
      />
    );

  return (
    <Menus>
      <Table busy={isPreviousData} columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
        <Table.Header>
          <div>Cabin</div>
          <div>Guest</div>
          <div>Dates</div>
          <div>Status</div>
          <div>Amount</div>
          <div></div>
        </Table.Header>

        {isLoading ? (
          <Table.Skeleton
            rows={PAGE_SIZE}
            rowHeight="6.6rem"
            compactRowHeight="8.3rem"
          />
        ) : (
          <Table.Body
            data={bookings}
            render={(booking) => (
              <BookingRow key={booking.id} booking={booking} />
            )}
          />
        )}

        <Table.Footer>
          {isLoading ? <PaginationSkeleton /> : <Pagination count={count} />}
        </Table.Footer>
      </Table>
    </Menus>
  );
}
