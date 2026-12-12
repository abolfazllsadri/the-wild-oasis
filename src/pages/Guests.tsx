import AddGuest from '@/features/guests/AddGuest';
import GuestTable from '@/features/guests/GuestTable';
import Heading from '@/ui/Heading';
import Row from '@/ui/Row';
import SearchInput from '@/ui/SearchInput';
import TableOperations from '@/ui/TableOperations';

export default function Guests() {
  return (
    <>
      <Row $type="horizontal">
        <Heading as="h1">All guests</Heading>

        <TableOperations>
          <SearchInput placeholder="Search name, email or ID" />
        </TableOperations>
      </Row>

      <Row>
        <GuestTable />
        <AddGuest />
      </Row>
    </>
  );
}
