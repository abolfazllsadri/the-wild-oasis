import CabinRow from '@/features/cabins/CabinRow';
import { useCabins } from '@/features/cabins/useCabins';
import { useQueryParams } from '@/hooks/useQueryParams';
import Empty from '@/ui/Empty';
import ErrorState from '@/ui/ErrorState';
import Menus from '@/ui/Menus';
import Table from '@/ui/Table';

export default function CabinTable() {
  const { isLoading, cabins, error, refetch } = useCabins();
  const { getParam } = useQueryParams();

  if (error) return <ErrorState resourceName="cabins" onRetry={refetch} />;

  if (!isLoading && !cabins?.length) return <Empty resourceName="cabins" />;

  const allCabins = cabins ?? [];

  // 1) FILTER
  const filterValue = getParam('discount') || 'all';

  let filteredCabins;
  if (filterValue === 'all') filteredCabins = allCabins;
  if (filterValue === 'no-discount')
    filteredCabins = allCabins.filter((cabin) => cabin.discount === 0);
  if (filterValue === 'with-discount')
    filteredCabins = allCabins.filter((cabin) => cabin.discount > 0);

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

        {isLoading ? (
          <Table.Skeleton
            rows={6}
            rowHeight="6.8rem"
            compactRowHeight="5.3rem"
          />
        ) : (
          <Table.Body
            data={sortedCabins}
            render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
          />
        )}
      </Table>
    </Menus>
  );
}
