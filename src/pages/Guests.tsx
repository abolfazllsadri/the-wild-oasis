import AddGuest from '@/features/guests/AddGuest';
import GuestTable from '@/features/guests/GuestTable';
import TableOperations from '@/ui/data/TableOperations';
import SearchInput from '@/ui/form/SearchInput';
import PageHeader from '@/ui/layout/PageHeader';
import Row from '@/ui/primitives/Row';

export default function Guests() {
  return (
    <>
      <PageHeader title="All guests">
        <TableOperations>
          <SearchInput placeholder="Search name, email or ID" />
        </TableOperations>
      </PageHeader>

      <Row>
        <GuestTable />
        <AddGuest />
      </Row>
    </>
  );
}
