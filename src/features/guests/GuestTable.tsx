import { useEffect } from 'react';

import { useQueryParams } from '@/hooks/useQueryParams';
import { Guest } from '@/types';
import Menus from '@/ui/data/Menus';
import Pagination, { PaginationSkeleton } from '@/ui/data/Pagination';
import type { MobileLayout } from '@/ui/data/Table';
import Table from '@/ui/data/Table';
import ErrorState from '@/ui/feedback/ErrorState';
import Empty from '@/ui/primitives/Empty';
import { PAGE_SIZE } from '@/utils/constants';
import GuestRow from './GuestRow';
import { useGuests } from './useGuests';

// Phone layout: name and menu on top, details below
const GUEST_CARD: MobileLayout = {
  columns: 'minmax(0, 1fr) auto',
  slots: ['name', 'email', 'id', 'nationality', 'menu'],
  areas: ['name menu', 'email email', 'id nationality'],
  breakpoint: 680,
};

export default function GuestTable() {
  const {
    guests,
    count,
    isLoading,
    isPlaceholderData,
    error,
    refetch,
    search,
    page,
  } = useGuests();

  const { setParam } = useQueryParams();

  // After deleting the last guest of the last page,
  // step back instead of showing an empty page.
  const pastTheEnd = !isLoading && !error && page > 1 && !guests?.length;

  useEffect(() => {
    if (pastTheEnd) setParam('page', String(page - 1));
  }, [pastTheEnd, page, setParam]);

  if (error && !pastTheEnd)
    return <ErrorState resourceName="guests" onRetry={refetch} />;

  if (!isLoading && !pastTheEnd && !guests?.length)
    return (
      <Empty resourceName={search ? `guests matching “${search}”` : 'guests'} />
    );

  return (
    <Menus>
      <Table
        mobile={GUEST_CARD}
        busy={isPlaceholderData}
        columns="2.2fr 2.4fr 1.4fr 1.6fr 3.2rem"
      >
        <Table.Header>
          <div>Guest</div>
          <div>Email</div>
          <div>National ID</div>
          <div>Nationality</div>
          <div></div>
        </Table.Header>

        {isLoading || pastTheEnd ? (
          <Table.Skeleton
            rows={PAGE_SIZE}
            rowHeight="6.6rem"
            compactRowHeight="11.9rem"
          />
        ) : (
          <Table.Body
            data={guests}
            render={(guest: Guest) => <GuestRow key={guest.id} guest={guest} />}
          />
        )}

        <Table.Footer>
          {isLoading ? <PaginationSkeleton /> : <Pagination count={count} />}
        </Table.Footer>
      </Table>
    </Menus>
  );
}
