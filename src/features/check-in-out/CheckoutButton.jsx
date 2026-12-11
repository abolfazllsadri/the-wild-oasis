import { Button } from '@/ui/button';
import { Link } from 'react-router-dom';

export default function CheckoutButton({ bookingId }) {
  return (
    <Button $size="small" as={Link} to={`/bookings/${bookingId}`}>
      Check out
    </Button>
  );
}
