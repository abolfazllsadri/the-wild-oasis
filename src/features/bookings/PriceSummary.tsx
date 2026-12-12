import type { Booking } from '@/types';

import type { BookingPrice } from './bookingPricing';

import { formatCurrency } from '@/utils/helpers';
import { Summary } from './BookingForm.styles';

interface Props {
  price: BookingPrice;
  numNights: number;
  booking?: Booking;
}

export default function PriceSummary({ price, numNights, booking }: Props) {
  const priceChangedAfterPayment =
    booking?.isPaid && price.totalPrice !== booking.totalPrice;

  return (
    <Summary>
      <p>
        {numNights} {numNights === 1 ? 'night' : 'nights'} · Total:{' '}
        {formatCurrency(price.totalPrice)}
      </p>

      {priceChangedAfterPayment && (
        <p>
          Already paid {formatCurrency(booking.totalPrice)}. Settle the
          difference with the guest.
        </p>
      )}
    </Summary>
  );
}
