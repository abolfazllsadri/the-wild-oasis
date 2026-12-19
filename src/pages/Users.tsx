import styled from 'styled-components';

import { ROLES, ROLE_DESCRIPTIONS, ROLE_LABELS } from '@/config/permissions';
import AddUser from '@/features/users/AddUser';
import UserTable from '@/features/users/UserTable';
import PageTitle from '@/ui/layout/PageTitle';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';

const Roles = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.4rem 1.6rem;
  color: var(--color-grey-500);
  font-size: 1.3rem;

  & dt {
    font-weight: 600;
    color: var(--color-grey-700);
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    gap: 0;

    & dd {
      margin-bottom: 0.6rem;
    }
  }
`;

export default function Users() {
  return (
    <>
      <PageTitle title="Users" />

      <Heading as="h1">Users</Heading>

      <Roles>
        {ROLES.map((role) => (
          <div key={role} style={{ display: 'contents' }}>
            <dt>{ROLE_LABELS[role]}</dt>
            <dd>{ROLE_DESCRIPTIONS[role]}</dd>
          </div>
        ))}
      </Roles>

      <Row>
        <UserTable />
        <AddUser />
      </Row>
    </>
  );
}
