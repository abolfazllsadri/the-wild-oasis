import { Button } from '@/ui/button';
import Can from '@/ui/Can';
import Modal from '@/ui/Modal';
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
