import AddCabin from '@/features/cabins/AddCabin';
import CabinTable from '@/features/cabins/CabinTable';
import CabinTableOperations from '@/features/cabins/CabinTableOperations';
import PageHeader from '@/ui/layout/PageHeader';
import Row from '@/ui/primitives/Row';

export default function Cabins() {
  return (
    <>
      <PageHeader title="All cabins">
        <CabinTableOperations />
      </PageHeader>

      <Row>
        <CabinTable />
        <AddCabin />
      </Row>
    </>
  );
}
