import AddBooking from '@/features/bookings/AddBooking';
import BookingTable from '@/features/bookings/BookingTable';
import BookingTableOperations from '@/features/bookings/BookingTableOperations';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Bookings() {
  return (
    <>
      <PageTitle title="Bookings" />

      <Row $type="horizontal">
        <Heading as="h1">All bookings</Heading>
        <BookingTableOperations />
      </Row>

      <Row>
        <BookingTable />
        <AddBooking />
      </Row>
    </>
  );
}
