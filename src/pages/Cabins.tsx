import AddCabin from '@/features/cabins/AddCabin';
import CabinTable from '@/features/cabins/CabinTable';
import CabinTableOperations from '@/features/cabins/CabinTableOperations';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

function Cabins() {
  return (
    <>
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

export default Cabins;
