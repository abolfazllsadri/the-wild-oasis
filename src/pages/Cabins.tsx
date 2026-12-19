import AddCabin from '@/features/cabins/AddCabin';
import CabinTable from '@/features/cabins/CabinTable';
import CabinTableOperations from '@/features/cabins/CabinTableOperations';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

export default function Cabins() {
  return (
    <>
      <PageTitle title="Cabins" />

      <Row $type="horizontal">
        <Heading as="h1">All cabins</Heading>
        <CabinTableOperations />
      </Row>

      <Row>
        <CabinTable />
        <AddCabin />
      </Row>
    </>
  );
}
