import Menus from '@/ui/data/Menus';
import Pagination, { PaginationSkeleton } from '@/ui/data/Pagination';
import Table, { MobileLayout } from '@/ui/data/Table';
import ErrorState from '@/ui/feedback/ErrorState';
import Empty from '@/ui/primitives/Empty';
import { PAGE_SIZE } from '@/utils/constants';
import BookingRow from './BookingRow';
import { useBookings } from './useBookings';

// Phone layout: one card per booking
const BOOKING_CARD: MobileLayout = {
  columns: 'auto minmax(0, 1fr) auto',
  slots: ['cabin', 'guest', 'dates', 'tag', 'amount', 'menu'],
  areas: ['cabin guest menu', 'dates dates dates', 'tag tag amount'],
  breakpoint: 800,
};

export default function BookingTable() {
  const {
    bookings,
    isLoading,
    isPlaceholderData,
    count,
    error,
    refetch,
    search,
  } = useBookings();

  if (error) return <ErrorState resourceName="bookings" onRetry={refetch} />;

  if (!isLoading && !bookings?.length)
    return (
      <Empty
        resourceName={search ? `bookings matching “${search}”` : 'bookings'}
      />
    );

  return (
    <Menus>
      <Table
        mobile={BOOKING_CARD}
        busy={isPlaceholderData}
        columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem"
      >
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
            compactRowHeight="14.8rem"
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
