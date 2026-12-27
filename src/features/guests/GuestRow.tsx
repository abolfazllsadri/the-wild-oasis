import { HiTrash as DeleteIcon, HiPencil as EditIcon } from 'react-icons/hi2';
import styled from 'styled-components';

import { GUEST_CARD } from '@/features/guests/guestCard';
import type { Guest } from '@/types';
import Can from '@/ui/access/Can';
import Menus from '@/ui/data/Menus';
import Table from '@/ui/data/Table';
import ConfirmDelete from '@/ui/feedback/ConfirmDelete';
import Modal from '@/ui/feedback/Modal';
import Flag from '@/ui/primitives/Flag';
import GuestForm from './GuestForm';
import { useDeleteGuest } from './useDeleteGuest';

interface Props {
  guest: Guest;
}

export default function GuestRow({ guest }: Props) {
  const { id, fullName, email, nationalID, nationality, countryFlag } = guest;
  const { deleteGuest, isDeleting } = useDeleteGuest();

  return (
    <Table.Row>
      <Name>
        <Flag src={countryFlag} />
        <span>{fullName}</span>
      </Name>
      <Muted>{email}</Muted>
      <div>
        <MobileLabel>ID </MobileLabel>
        {nationalID || <strong>&mdash;</strong>}
      </div>
      <div>{nationality || <strong>&mdash;</strong>}</div>

      <div>
        <Can permission="write">
          <Modal>
            <Menus.Menu>
              <Menus.Toggle id={id} />

              <Menus.List id={id}>
                <Modal.Open opens="edit">
                  <Menus.Button icon={<EditIcon />}>Edit</Menus.Button>
                </Modal.Open>

                <Modal.Open opens="delete">
                  <Menus.Button icon={<DeleteIcon />}>Delete</Menus.Button>
                </Modal.Open>
              </Menus.List>

              <Modal.Window name="edit">
                <GuestForm guestToEdit={guest} />
              </Modal.Window>

              <Modal.Window name="delete">
                <ConfirmDelete
                  resourceName="guest"
                  disabled={isDeleting}
                  onConfirm={() => deleteGuest(id)}
                />
              </Modal.Window>
            </Menus.Menu>
          </Modal>
        </Can>
      </div>
    </Table.Row>
  );
}

const Name = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  min-width: 0;
  font-weight: 500;

  & span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const Muted = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-grey-500);
`;

/** Names a value on the phone card layout; the desktop table has headers. */
const MobileLabel = styled.span`
  display: none;
  color: var(--color-grey-500);

  @container (max-width: ${GUEST_CARD.breakpoint}px) {
    display: inline;
  }
`;
