import { Button } from '@/ui/button';
import Modal from '@/ui/Modal';
import GuestForm from './GuestForm';

export default function AddGuest() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="guest-form">
          <Button>Add new guest</Button>
        </Modal.Open>

        <Modal.Window name="guest-form">
          <GuestForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
