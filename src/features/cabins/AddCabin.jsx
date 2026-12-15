import Can from '@/ui/access/Can';
import Modal from '@/ui/feedback/Modal';
import { Button } from '@/ui/primitives/Button';
import CreateCabinForm from './CreateCabinForm';

export default function AddCabin() {
  return (
    <Can permission="write">
      <div>
        <Modal>
          <Modal.Open opens="cabin-form">
            <Button>Add new cabin</Button>
          </Modal.Open>

          <Modal.Window name="cabin-form">
            <CreateCabinForm />
          </Modal.Window>
        </Modal>
      </div>
    </Can>
  );
}
