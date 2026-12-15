import Can from '@/ui/access/Can';
import Modal from '@/ui/feedback/Modal';
import { Button } from '@/ui/primitives/Button';
import GuestForm from './GuestForm';

export default function AddGuest() {
  return (
    <Can permission="write">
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
    </Can>
  );
}
