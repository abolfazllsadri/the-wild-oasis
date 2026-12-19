import AddGuest from '@/features/guests/AddGuest';
import GuestTable from '@/features/guests/GuestTable';
import TableOperations from '@/ui/data/TableOperations';
import SearchInput from '@/ui/form/SearchInput';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Guests() {
  return (
    <>
      <PageTitle title="Guests" />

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
