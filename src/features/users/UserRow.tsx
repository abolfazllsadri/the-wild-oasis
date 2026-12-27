import {
  HiTrash as DeleteIcon,
  HiOutlineKey as KeyIcon,
} from 'react-icons/hi2';
import styled from 'styled-components';

import { ROLES, ROLE_LABELS, type Role } from '@/config/permissions';
import type { StaffUser } from '@/services/apiUsers';
import Menus from '@/ui/data/Menus';
import Table from '@/ui/data/Table';
import ConfirmDelete from '@/ui/feedback/ConfirmDelete';
import Modal from '@/ui/feedback/Modal';
import Select from '@/ui/form/Select';
import Tag from '@/ui/primitives/Tag';
import { formatDistanceFromNow } from '@/utils/helpers';
import ResetPasswordForm from './ResetPasswordForm';
import { useChangeRole, useRemoveUser } from './useUserActions';

const Person = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & strong {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-weight: 500;
  }

  & span:not(:first-child),
  & > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Muted = styled.div`
  color: var(--color-grey-500);
  font-size: 1.3rem;
`;

const ROLE_TAG: Record<Role, 'green' | 'blue' | 'silver'> = {
  owner: 'green',
  staff: 'blue',
  viewer: 'silver',
};

export default function UserRow({ user }: { user: StaffUser }) {
  const { id, fullName, email, role, lastSignInAt, isYou } = user;
  const { mutate: changeRole, isPending: isChanging } = useChangeRole();
  const { mutate: removeUser, isPending: isRemoving } = useRemoveUser();

  return (
    <Table.Row>
      <Person>
        <strong>
          {fullName || email}
          {isYou && <Tag $type="silver">You</Tag>}
        </strong>
        {fullName && <span>{email}</span>}
      </Person>

      <div>
        {isYou && role ? (
          <Tag $type={ROLE_TAG[role]}>{ROLE_LABELS[role]}</Tag>
        ) : (
          <Select
            $type="white"
            aria-label={`Role of ${fullName || email}`}
            value={role ?? ''}
            disabled={isChanging}
            onChange={(e) =>
              changeRole({ userId: id, role: e.target.value as Role })
            }
            options={[
              ...(role ? [] : [{ value: '', label: 'No role' }]),
              ...ROLES.map((r) => ({ value: r, label: ROLE_LABELS[r] })),
            ]}
          />
        )}
      </div>

      <Muted>
        {lastSignInAt
          ? formatDistanceFromNow(lastSignInAt)
          : 'Not signed in yet'}
      </Muted>

      <div>
        {!isYou && (
          <Modal>
            <Menus.Menu>
              <Menus.Toggle id={id} />

              <Menus.List id={id}>
                <Modal.Open opens="password">
                  <Menus.Button icon={<KeyIcon />}>Reset password</Menus.Button>
                </Modal.Open>

                <Modal.Open opens="remove">
                  <Menus.Button icon={<DeleteIcon />}>Remove user</Menus.Button>
                </Modal.Open>
              </Menus.List>

              <Modal.Window name="password">
                <ResetPasswordForm userId={id} />
              </Modal.Window>

              <Modal.Window name="remove">
                <ConfirmDelete
                  resourceName="user"
                  disabled={isRemoving}
                  onConfirm={() => removeUser(id)}
                />
              </Modal.Window>
            </Menus.Menu>
          </Modal>
        )}
      </div>
    </Table.Row>
  );
}
