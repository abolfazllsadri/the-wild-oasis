import Menus from '@/ui/data/Menus';
import Table from '@/ui/data/Table';
import ErrorState from '@/ui/feedback/ErrorState';
import UserRow from './UserRow';
import { useUsers } from './useUsers';

// Phone layout: person and menu on top, role and last sign-in below
const USER_CARD = {
  columns: 'minmax(0, 1fr) auto',
  slots: ['person', 'role', 'last', 'menu'],
  areas: ['person menu', 'role last'],
  breakpoint: 600,
};

export default function UserTable() {
  const { isLoading, users, error, refetch } = useUsers();

  if (error)
    return <ErrorState resourceName="users" onRetry={() => refetch()} />;

  return (
    <Menus>
      <Table
        busy={isLoading}
        mobile={USER_CARD}
        columns="2.4fr 1.4fr 1.6fr 3.2rem"
      >
        <Table.Header>
          <div>User</div>
          <div>Role</div>
          <div>Last sign-in</div>
          <div></div>
        </Table.Header>

        {isLoading ? (
          <Table.Skeleton
            rows={4}
            rowHeight="6.6rem"
            compactRowHeight="11.2rem"
          />
        ) : (
          <Table.Body
            data={users}
            render={(user: (typeof users)[number]) => (
              <UserRow key={user.id} user={user} />
            )}
          />
        )}
      </Table>
    </Menus>
  );
}
