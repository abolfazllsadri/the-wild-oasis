import CreateUserForm from '@/features/users/CreateUserForm';
import { Button } from '@/ui/button';
import Modal from '@/ui/Modal';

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
