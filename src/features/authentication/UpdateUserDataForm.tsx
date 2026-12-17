import { useState, type SubmitEvent } from 'react';

import FileInput from '@/ui/form/FileInput';
import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import { Button } from '@/ui/primitives/Button';
import { useUpdateUser } from './useUpdateUser';
import { useUser } from './useUser';

export default function UpdateUserDataForm() {
  const { user } = useUser();
  const email = user?.email ?? '';
  const user_metadata = user?.user_metadata;

  // Accounts made by hand in the Supabase dashboard have no name yet
  const currentFullName = user_metadata?.fullName ?? '';

  const { updateUser, isUpdating } = useUpdateUser();

  const [avatar, setAvatar] = useState<File | null>(null);
  const [fullName, setFullName] = useState(currentFullName);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    if (!fullName || currentFullName === fullName) return;

    updateUser(
      { fullName, avatar },
      {
        onSuccess: () => {
          setAvatar(null);
          form.reset();
        },
      },
    );
  }

  function handleCancel() {
    setFullName(currentFullName);
    setAvatar(null);
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label="Email address">
        <Input value={email} disabled />
      </FormRow>

      <FormRow label="Full name">
        <Input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          id="fullName"
          placeholder="Your name"
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow label="Avatar image">
        <FileInput
          id="avatar"
          accept="image/*"
          onChange={(e) => setAvatar(e.target.files?.[0] ?? null)}
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          $variation="secondary"
          onClick={handleCancel}
          disabled={isUpdating || currentFullName === fullName}
        >
          Cancel
        </Button>

        <Button disabled={isUpdating || currentFullName === fullName}>
          Update account
        </Button>
      </FormRow>
    </Form>
  );
}
