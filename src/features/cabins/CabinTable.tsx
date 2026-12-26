import CabinRow from '@/features/cabins/CabinRow';
import { useCabins } from '@/features/cabins/useCabins';
import { useQueryParams } from '@/hooks/useQueryParams';
import type { Cabin } from '@/types';
import Menus from '@/ui/data/Menus';
import type { MobileLayout } from '@/ui/data/Table';
import Table from '@/ui/data/Table';
import ErrorState from '@/ui/feedback/ErrorState';
import Empty from '@/ui/primitives/Empty';

// Phone layout: photo on the left, details on the right
const CABIN_CARD: MobileLayout = {
  columns: '9.6rem minmax(0, 1fr) auto',
  slots: ['photo', 'name', 'capacity', 'price', 'discount', 'menu'],
  areas: ['photo name menu', 'photo capacity capacity', 'photo price discount'],
  breakpoint: 620,
};

export default function CabinTable() {
  const { isLoading, cabins, error, refetch } = useCabins();
  const { getParam } = useQueryParams();

  if (error) return <ErrorState resourceName="cabins" onRetry={refetch} />;

  if (!isLoading && !cabins?.length) return <Empty resourceName="cabins" />;

  const allCabins = cabins ?? [];

  // 1) FILTER
  const filterValue = getParam('discount') || 'all';

  let filteredCabins = allCabins;

  if (filterValue === 'no-discount')
    filteredCabins = allCabins.filter((cabin) => !cabin.discount);
  if (filterValue === 'with-discount')
    filteredCabins = allCabins.filter((cabin) => (cabin.discount ?? 0) > 0);

  // 2) SORT
  const sortBy = getParam('sortBy') || 'name-asc';
  const [field, direction] = sortBy.split('-');

  const modifier = direction === 'asc' ? 1 : -1;
  const sortedCabins = [...filteredCabins].sort(
    (a, b) =>
      String(a[field as keyof Cabin]).localeCompare(
        String(b[field as keyof Cabin]),
        undefined,
        { numeric: true },
      ) * modifier,
  );

  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 3.2rem" mobile={CABIN_CARD}>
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
            compactRowHeight="11.9rem"
            thumbnail={true}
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
