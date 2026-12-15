import CreateUserForm from '@/features/users/CreateUserForm';
import Modal from '@/ui/feedback/Modal';
import { Button } from '@/ui/primitives/Button';

export default function AddUser() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="user-form">
          <Button>Add new user</Button>
        </Modal.Open>

        <Modal.Window name="user-form">
          <CreateUserForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
