import AddBooking from '@/features/bookings/AddBooking';
import BookingTable from '@/features/bookings/BookingTable';
import BookingTableOperations from '@/features/bookings/BookingTableOperations';
import PageHeader from '@/ui/layout/PageHeader';
import Row from '@/ui/primitives/Row';

export default function Bookings() {
  return (
    <>
      <PageHeader title="All bookings">
        <BookingTableOperations />
      </PageHeader>

      <Row>
        <BookingTable />
        <AddBooking />
      </Row>
    </>
  );
}
