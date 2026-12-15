import { format, isToday } from 'date-fns';
import {
  HiArrowDownOnSquare as CheckInIcon,
  HiArrowUpOnSquare as CheckOutIcon,
  HiTrash as DeleteIcon,
  HiEye as DetailsIcon,
  HiPencil as EditIcon,
} from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

import { usePermissions } from '@/features/authentication/useRole';
import Can from '@/ui/access/Can';
import Menus from '@/ui/data/Menus';
import Table from '@/ui/data/Table';
import ConfirmDelete from '@/ui/feedback/ConfirmDelete';
import Modal from '@/ui/feedback/Modal';
import Tag from '@/ui/primitives/Tag';
import { formatCurrency, formatDistanceFromNow } from '@/utils/helpers';
import CreateBookingForm from './CreateBookingForm';
import { useDeleteBooking } from './useDeleteBooking';

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: 'Sono';
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-family: 'Sono', 'Consolas';
  font-weight: 500;
`;

export default function BookingRow({ booking }) {
  const navigate = useNavigate();
  const { deleteBooking, isDeleting } = useDeleteBooking();
  const { can } = usePermissions();

  const {
    id: bookingId,
    startDate,
    endDate,
    numNights,
    totalPrice,
    status,
    guests: { fullName: guestName, email },
    cabins: { name: cabinName },
  } = booking || {};

  const statusToTagName = {
    unconfirmed: 'blue',
    'checked-in': 'green',
    'checked-out': 'silver',
  };

  return (
    <Table.Row>
      <Cabin>{cabinName}</Cabin>

      <Stacked>
        <span>{guestName}</span>
        <span>{email}</span>
      </Stacked>

      <Stacked>
        <span>
          {isToday(new Date(startDate))
            ? 'Today'
            : formatDistanceFromNow(startDate)}{' '}
          &rarr; {numNights} night stay
        </span>

        <span>
          {format(new Date(startDate), 'MMM dd yyyy')} &mdash;{' '}
          {format(new Date(endDate), 'MMM dd yyyy')}
        </span>
      </Stacked>

      <Tag $type={statusToTagName[status]}>{status.replace('-', ' ')}</Tag>

      <Amount>{formatCurrency(totalPrice)}</Amount>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={bookingId} />

          <Menus.List id={bookingId}>
            <Menus.Button
              icon={<DetailsIcon />}
              onClick={() => navigate(`/bookings/${bookingId}`)}
            >
              See details
            </Menus.Button>

            {can('write') && status === 'unconfirmed' && (
              <Menus.Button
                icon={<CheckInIcon />}
                onClick={() => navigate(`/checkin/${bookingId}`)}
              >
                Check in
              </Menus.Button>
            )}

            {status === 'checked-in' && (
              <Menus.Button
                icon={<CheckOutIcon />}
                onClick={() => navigate(`/bookings/${bookingId}`)}
              >
                Check out
              </Menus.Button>
            )}

            {status !== 'checked-out' && (
              <Modal.Open opens="edit">
                <Menus.Button icon={<EditIcon />}>Edit booking</Menus.Button>
              </Modal.Open>
            )}

            <Can permission="write">
              <Modal.Open opens="delete">
                <Menus.Button icon={<DeleteIcon />}>
                  Delete booking
                </Menus.Button>
              </Modal.Open>
            </Can>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="edit">
          <CreateBookingForm bookingToEdit={booking} />
        </Modal.Window>

        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="booking"
            disabled={isDeleting}
            onConfirm={() => deleteBooking(bookingId)}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}
