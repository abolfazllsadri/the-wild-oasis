import { Button } from '@/ui/primitives/Button';
import { Link } from 'react-router';

export default function CheckoutButton({ bookingId }: { bookingId: number }) {
  return (
    <Button $size="small" as={Link} to={`/bookings/${bookingId}`}>
      Check out
    </Button>
  );
}
