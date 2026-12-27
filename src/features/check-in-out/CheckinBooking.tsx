import { useState } from 'react';
import styled from 'styled-components';

import Empty from '@/ui/primitives/Empty';

import BookingDataBox from '@/features/bookings/BookingDataBox';
import BookingDetailSkeleton from '@/features/bookings/BookingDetailSkeleton';
import { useBooking } from '@/features/bookings/useBooking';
import { useSettings } from '@/features/settings/useSettings';
import { useMoveBack } from '@/hooks/useMoveBack';
import Checkbox from '@/ui/form/Checkbox';
import { Button } from '@/ui/primitives/Button';
import ButtonGroup from '@/ui/primitives/ButtonGroup';
import ButtonText from '@/ui/primitives/ButtonText';
import Heading from '@/ui/primitives/Heading';
import Row from '@/ui/primitives/Row';
import { formatCurrency } from '@/utils/helpers';
import { Navigate } from 'react-router';
import { useCheckin } from './useCheckin';

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;

  @media (max-width: 768px) {
    padding: 1.6rem 2rem;
  }

  @media (max-width: 576px) {
    padding: 1.2rem 1.6rem;
  }
`;

export default function CheckinBooking() {
  const [paidChoice, setPaidChoice] = useState<boolean | null>(null);
  const [addBreakfast, setAddBreakfast] = useState(false);
  const { booking, isLoading } = useBooking();

  const confirmPaid = paidChoice ?? booking?.isPaid ?? false;
  const setConfirmPaid = setPaidChoice;

  const moveBack = useMoveBack();
  const { checkin, isCheckingIn } = useCheckin();
  const { settings, isLoading: isLoadingSettings } = useSettings();

  if (isLoading || isLoadingSettings) return <BookingDetailSkeleton />;

  if (!booking) return <Empty resourceName="booking" />;

  // The URL can be typed by hand; only new bookings can be checked in
  if (booking.status !== 'unconfirmed')
    return <Navigate to={`/bookings/${booking.id}`} replace />;

  const { id: bookingId, guests, hasBreakfast } = booking;

  // Nullable in the database; a missing value counts as 0
  const totalPrice = booking.totalPrice ?? 0;
  const numGuests = booking.numGuests ?? 0;
  const numNights = booking.numNights ?? 0;

  const optionalBreakfastPrice =
    (settings?.breakfastPrice ?? 0) * numNights * numGuests;

  function handleCheckin() {
    if (!confirmPaid) return;

    if (addBreakfast) {
      checkin({
        bookingId,
        breakfast: {
          hasBreakfast: true,
          extrasPrice: optionalBreakfastPrice,
          totalPrice: totalPrice + optionalBreakfastPrice,
        },
      });
    } else {
      checkin({ bookingId, breakfast: {} });
    }
  }

  return (
    <>
      <Row $type="horizontal">
        <Heading as="h1">Check in booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      {!hasBreakfast && (
        <Box>
          <Checkbox
            checked={addBreakfast}
            onChange={() => {
              setAddBreakfast((add) => !add);
              setConfirmPaid(false);
            }}
            id="breakfast"
          >
            Want to add breakfast for {formatCurrency(optionalBreakfastPrice)}?
          </Checkbox>
        </Box>
      )}

      <Box>
        <Checkbox
          checked={confirmPaid}
          onChange={() => setConfirmPaid(!confirmPaid)}
          disabled={confirmPaid || isCheckingIn}
          id="confirm"
        >
          I confirm that {guests?.fullName ?? 'the guest'} has paid the total
          amount of{' '}
          {!addBreakfast
            ? formatCurrency(totalPrice)
            : `${formatCurrency(
                totalPrice + optionalBreakfastPrice,
              )} (${formatCurrency(totalPrice)} + ${formatCurrency(
                optionalBreakfastPrice,
              )})`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button onClick={handleCheckin} disabled={!confirmPaid || isCheckingIn}>
          Check in booking #{bookingId}
        </Button>

        <Button $variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}
