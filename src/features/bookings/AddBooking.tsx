import Can from '@/ui/access/Can';
import Modal from '@/ui/feedback/Modal';
import { Button } from '@/ui/primitives/Button';
import CreateBookingForm from './CreateBookingForm';

export default function AddBooking() {
  return (
    <Can permission="write">
      <div>
        <Modal>
          <Modal.Open opens="booking-form">
            <Button>Add new booking</Button>
          </Modal.Open>

          <Modal.Window name="booking-form">
            <CreateBookingForm />
          </Modal.Window>
        </Modal>
      </div>
    </Can>
  );
}
