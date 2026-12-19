import type { RestaurantBill } from '@/types';
import { isToday } from 'date-fns';
import {
  HiOutlineHomeModern as CabinIcon,
  HiOutlineCheckCircle as CheckIcon,
  HiOutlineCurrencyDollar as DollarIcon,
  HiOutlineChatBubbleBottomCenterText as ObservationsIcon,
} from 'react-icons/hi2';
import { RiRestaurant2Line as RestaurantIcon } from 'react-icons/ri';
import type { BookingDetailData } from './bookings.types';

import DataItem from '@/ui/primitives/DataItem';
import Flag from '@/ui/primitives/Flag';
import {
  calcRestaurantTotal,
  formatCurrency,
  formatDate,
  formatDistanceFromNow,
} from '@/utils/helpers';
import styled from 'styled-components';

interface Props {
  booking: BookingDetailData;
  bills?: RestaurantBill[];
  /** Pass it to show a remove button next to each restaurant bill */
  onDeleteBill?: (billId: number) => void;
}

export default function BookingDataBox({
  booking,
  bills = [],
  onDeleteBill,
}: Props) {
  const {
    created_at,
    startDate,
    endDate,
    numNights,
    numGuests,
    cabinPrice,
    extrasPrice,
    totalPrice,
    hasBreakfast,
    observations,
    isPaid,
    status,
    guests,
    cabins,
  } = booking;

  const { fullName: guestName, email, countryFlag, nationalID } = guests ?? {};

  const cabinName = cabins?.name;

  const restaurantTotal = calcRestaurantTotal(bills);

  const total = (totalPrice ?? 0) + restaurantTotal;

  // isPaid covers the stay only; restaurant charges are settled at check-out
  const hasOpenCharges = restaurantTotal > 0 && status !== 'checked-out';

  const isSettled = Boolean(isPaid) && !hasOpenCharges;

  const breakdown = [
    `${formatCurrency(cabinPrice)} cabin`,
    hasBreakfast && `${formatCurrency(extrasPrice)} breakfast`,
    restaurantTotal > 0 && `${formatCurrency(restaurantTotal)} restaurant`,
  ]
    .filter(Boolean)
    .join(' + ');

  const paymentLabel = isSettled
    ? 'Paid'
    : isPaid
      ? `${formatCurrency(restaurantTotal)} due`
      : 'Will pay at property';

  return (
    <StyledBookingDataBox>
      <Header>
        <div>
          <CabinIcon />
          <p>
            {numNights} nights in Cabin <span>{cabinName}</span>
          </p>
        </div>

        <p>
          {formatDate(startDate, 'EEE, MMM dd yyyy')} (
          {startDate && isToday(new Date(startDate))
            ? 'Today'
            : formatDistanceFromNow(startDate)}
          ) &mdash; {formatDate(endDate, 'EEE, MMM dd yyyy')}
        </p>
      </Header>

      <Section>
        <Guest>
          {countryFlag && <Flag src={countryFlag} />}

          <p>
            {guestName}{' '}
            {numGuests && numGuests > 1 ? `+ ${numGuests - 1} guests` : ''}
          </p>

          <span>&bull;</span>
          <p>{email}</p>
          <span>&bull;</span>
          <p>National ID {nationalID}</p>
        </Guest>

        {observations && (
          <DataItem icon={<ObservationsIcon />} label="Observations">
            {observations}
          </DataItem>
        )}

        <DataItem icon={<CheckIcon />} label="Breakfast included?">
          {hasBreakfast ? 'Yes' : 'No'}
        </DataItem>

        {restaurantTotal > 0 && (
          <RestaurantBox>
            <RestaurantLabel>
              <RestaurantIcon />
              <span>Restaurant charges</span>
            </RestaurantLabel>

            {bills.map((bill) => (
              <RestaurantItem key={bill.id}>
                <span>
                  {formatCurrency(bill.amount)}
                  {onDeleteBill && (
                    <RemoveButton
                      type="button"
                      aria-label={`Remove ${bill.item}`}
                      onClick={() => onDeleteBill(bill.id)}
                    >
                      &times;
                    </RemoveButton>
                  )}
                </span>
              </RestaurantItem>
            ))}

            <RestaurantTotal>
              <span>Total</span>
              <span>{formatCurrency(restaurantTotal)}</span>
            </RestaurantTotal>
          </RestaurantBox>
        )}

        <Price $isPaid={isSettled}>
          <DataItem icon={<DollarIcon />} label="Total price">
            {formatCurrency(total)} ({breakdown})
          </DataItem>

          <p>{paymentLabel}</p>
        </Price>
      </Section>

      <Footer>
        <p>Booked {formatDate(created_at, 'EEE, MMM dd yyyy')}</p>
      </Footer>
    </StyledBookingDataBox>
  );
}

const StyledBookingDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  overflow: hidden;
`;

const Header = styled.header`
  color: var(--color-brand-50);
  background-color: var(--color-brand-700);
  padding: 2rem 4rem;
  font-size: 1.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.8rem;
  }

  & span {
    font-family: 'Sono', 'Consolas';
    font-size: 2rem;
    margin-left: 4px;
  }

  @media (max-width: 1000px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
    padding: 1.6rem 2.4rem;
  }

  @media (max-width: 576px) {
    padding: 1.2rem 1.6rem;
    font-size: 1.4rem;

    & div:first-child {
      font-size: 1.4rem;
    }

    & div:first-child svg {
      height: 2.4rem;
      width: 2.4rem;
    }
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;

  @media (max-width: 768px) {
    padding: 2.4rem 2.4rem 1.2rem;
  }

  @media (max-width: 576px) {
    padding: 1.6rem 1.6rem 0.8rem;
  }
`;

const Guest = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }

  @media (max-width: 576px) {
    flex-wrap: wrap;
    gap: 0.8rem;
  }
`;

const Price = styled.div<{ $isPaid: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem 3.2rem;
  border-radius: var(--border-radius-sm);
  margin-top: 2.4rem;

  background-color: ${(props) =>
    props.$isPaid ? 'var(--color-green-100)' : 'var(--color-yellow-100)'};
  color: ${(props) =>
    props.$isPaid ? 'var(--color-green-700)' : 'var(--color-yellow-700)'};

  & p:last-child {
    text-transform: uppercase;
    font-size: 1.4rem;
    font-weight: 600;
  }

  svg {
    height: 2.4rem;
    width: 2.4rem;
    color: currentColor !important;
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
    padding: 1.2rem 1.6rem;
  }
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;

  @media (max-width: 768px) {
    padding: 1.2rem 2.4rem;
  }

  @media (max-width: 576px) {
    padding: 1rem 1.6rem;
  }
`;

const RestaurantBox = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.6rem;
  background-color: var(--color-grey-50);
  border-radius: var(--border-radius-md);

  @media (max-width: 576px) {
    padding: 1.2rem;
  }
`;
const RestaurantLabel = styled.p`
  font-weight: 500;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-600);
  }
`;
const RestaurantItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.2rem 0;
`;

const RestaurantTotal = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 0.8rem;
  padding-top: 0.8rem;
  border-top: 1px solid var(--color-grey-200);
  font-weight: 600;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  margin-left: 1.2rem;
  color: var(--color-red-700);
`;
