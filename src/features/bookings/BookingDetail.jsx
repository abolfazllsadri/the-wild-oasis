import styled from 'styled-components';

import { usePermissions } from '@/features/authentication/useRole';
import { useCheckout } from '@/features/check-in-out/useCheckout';
import { useRestaurantBills } from '@/features/restaurant/useRestaurantBills';
import { useMoveBack } from '@/hooks/useMoveBack';
import ConfirmDelete from '@/ui/feedback/ConfirmDelete';
import Modal from '@/ui/feedback/Modal';
import { Button } from '@/ui/primitives/Button';
import ButtonGroup from '@/ui/primitives/ButtonGroup';
import ButtonText from '@/ui/primitives/ButtonText';
import Empty from '@/ui/primitives/Empty';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';
import Tag from '@/ui/primitives/Tag';
import { useNavigate } from 'react-router-dom';
import BookingDataBox from './BookingDataBox';
import { useBooking } from './useBooking';
import { useDeleteBooking } from './useDeleteBooking';

import BookingDetailSkeleton from '@/features/bookings/BookingDetailSkeleton';
import { useDeleteRestaurantBill } from '@/features/restaurant/useDeleteRestaurantBill';
import Checkbox from '@/ui/form/Checkbox';
import { calcRestaurantTotal, formatCurrency } from '@/utils/helpers';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { downloadInvoice } from './downloadInvoice';

const ConfirmBox = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 1.6rem 2.4rem;
`;

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;

  @media (max-width: 576px) {
    flex-wrap: wrap;
    gap: 1.2rem;
  }
`;

export default function BookingDetail() {
  const { booking, isLoading } = useBooking();
  const { checkout, isCheckingOut } = useCheckout();
  const { deleteBooking, isDeleting } = useDeleteBooking();
  const { bills, isLoading: isBillsLoading } = useRestaurantBills();

  const { can } = usePermissions();
  const canWrite = can('write');

  const moveBack = useMoveBack();
  const navigate = useNavigate();

  const { deleteBill } = useDeleteRestaurantBill();
  const [confirmPaid, setConfirmPaid] = useState(false);

  if (isLoading || isBillsLoading) return <BookingDetailSkeleton />;
  if (!booking) return <Empty resourceName="booking" />;

  const { status, id: bookingId, isPaid, totalPrice, guests } = booking;
  const amountDue =
    calcRestaurantTotal(bills) + (isPaid ? 0 : (totalPrice ?? 0));
  const needsPayment = status === 'checked-in' && amountDue > 0;

  async function handleInvoice() {
    try {
      await downloadInvoice(bookingId);
    } catch (error) {
      console.error(error);
      toast.error('Invoice could not be created');
    }
  }

  const statusToTagName = {
    unconfirmed: 'blue',
    'checked-in': 'green',
    'checked-out': 'silver',
  };

  return (
    <>
      <Row $type="horizontal">
        <HeadingGroup>
          <Heading as="h1">Booking #{bookingId}</Heading>
          <Tag $type={statusToTagName[status]}>{status.replace('-', ' ')}</Tag>
        </HeadingGroup>

        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox
        bills={bills}
        booking={booking}
        onDeleteBill={
          canWrite && status === 'checked-in'
            ? (billId) => {
                deleteBill(billId);
                setConfirmPaid(false);
              }
            : undefined
        }
      />

      {canWrite && needsPayment && (
        <ConfirmBox>
          <Checkbox
            id="confirm-charges"
            checked={confirmPaid}
            onChange={() => setConfirmPaid((value) => !value)}
          >
            I confirm that {guests.fullName} has paid the remaining{' '}
            {formatCurrency(amountDue)}
          </Checkbox>
        </ConfirmBox>
      )}

      <ButtonGroup>
        {canWrite && status === 'unconfirmed' && (
          <Button onClick={() => navigate(`/checkin/${bookingId}`)}>
            Check in
          </Button>
        )}

        {canWrite && status === 'checked-in' && (
          <Button
            onClick={() => checkout(bookingId)}
            disabled={isCheckingOut || (needsPayment && !confirmPaid)}
          >
            Check out
          </Button>
        )}

        {status === 'checked-out' && (
          <Button onClick={handleInvoice}>Download invoice</Button>
        )}

        {canWrite && (
          <Modal>
            <Modal.Open opens="delete">
              <Button $variation="danger">Delete booking</Button>
            </Modal.Open>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="booking"
                disabled={isDeleting}
                onConfirm={() =>
                  deleteBooking(bookingId, { onSettled: () => navigate(-1) })
                }
              />
            </Modal.Window>
          </Modal>
        )}

        <Button $variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}
