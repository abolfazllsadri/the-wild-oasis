import { Link } from 'react-router-dom';
import styled from 'styled-components';

import type { getStaysTodayActivity } from '@/services/apiBookings';
import { Button } from '@/ui/primitives/Button';
import Flag from '@/ui/primitives/Flag';
import Tag from '@/ui/primitives/Tag';
import CheckoutButton from './CheckoutButton';

type Activity = Awaited<ReturnType<typeof getStaysTodayActivity>>[number];

interface Props {
  activity: Activity;
}

export default function TodayItem({ activity }: Props) {
  const { id, status, guests, numNights } = activity;

  return (
    <StyledTodayItem>
      {status === 'unconfirmed' && <Tag $type="green">Arriving</Tag>}
      {status === 'checked-in' && <Tag $type="blue">Departing</Tag>}

      <Flag src={guests?.countryFlag} />
      <Guest>{guests?.fullName ?? 'Unknown guest'}</Guest>
      <Nights>{numNights} nights</Nights>

      {status === 'unconfirmed' && (
        <Button
          $size="small"
          $variation="primary"
          as={Link}
          to={`/checkin/${id}`}
        >
          Check in
        </Button>
      )}

      {status === 'checked-in' && <CheckoutButton bookingId={id} />}
    </StyledTodayItem>
  );
}

const StyledTodayItem = styled.li`
  display: grid;
  grid-template-columns: 9rem 2rem 1fr 7rem 9rem;
  gap: 1.2rem;
  align-items: center;

  font-size: 1.4rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  &:first-child {
    border-top: 1px solid var(--color-grey-100);
  }

  @media (max-width: 768px) {
    grid-template-columns: 7rem 2rem 1fr;
    gap: 0.8rem;
  }

  @media (max-width: 576px) {
    grid-template-columns: auto 2rem minmax(0, 1fr) auto;
    row-gap: 0;
    padding: 1.2rem 0;

    & > :last-child {
      grid-column: 4;
      grid-row: 1 / span 2;
    }
  }
`;

const Guest = styled.div`
  font-weight: 500;
`;

const Nights = styled.div`
  @media (max-width: 576px) {
    grid-column: 3;
    font-size: 1.2rem;
    color: var(--color-grey-500);
  }
`;
