import CabinRow from '@/features/cabins/CabinRow';
import { useCabins } from '@/features/cabins/useCabins';
import { useQueryParams } from '@/hooks/useQueryParams';
import Empty from '@/ui/Empty';
import Menus from '@/ui/Menus';
import Spinner from '@/ui/Spinner';
import Table from '@/ui/Table';

export default function CabinTable() {
  const { isLoading, cabins, error } = useCabins();
  const { getParam } = useQueryParams();

  if (isLoading) return <Spinner />;

  if (error) return <p>{error.message}</p>;
  if (!cabins?.length) return <Empty resourceName="cabins" />;

  // 1) FILTER
  const filterValue = getParam('discount') || 'all';

  let filteredCabins;
  if (filterValue === 'all') filteredCabins = cabins;
  if (filterValue === 'no-discount')
    filteredCabins = cabins.filter((cabin) => cabin.discount === 0);
  if (filterValue === 'with-discount')
    filteredCabins = cabins.filter((cabin) => cabin.discount > 0);

  // 2) SORT
  const sortBy = getParam('sortBy') || 'name-asc';
  const [field, direction] = sortBy.split('-');

  const modifier = direction === 'asc' ? 1 : -1;
  const sortedCabins = [...filteredCabins].sort(
    (a, b) =>
      String(a[field]).localeCompare(String(b[field]), undefined, {
        numeric: true,
      }) * modifier,
  );

  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 3.2rem">
        <Table.Header>
          <div></div>
          <div>Cabin</div>
          <div>Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={sortedCabins}
          render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
        />
      </Table>
    </Menus>
  );
}
