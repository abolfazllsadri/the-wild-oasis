import { useForm } from 'react-hook-form';

import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import { Button } from '@/ui/primitives/Button';
import { useResetPassword } from './useUserActions';

interface FormValues {
  password: string;
  passwordConfirm: string;
}

interface Props {
  userId: string;
  onCloseModal?: () => void;
}

export default function ResetPasswordForm({ userId, onCloseModal }: Props) {
  const { mutate: resetPassword, isPending } = useResetPassword();
  const { register, handleSubmit, getValues, formState } =
    useForm<FormValues>();
  const { errors } = formState;

  function onSubmit({ password }: FormValues) {
    resetPassword({ userId, password }, { onSuccess: () => onCloseModal?.() });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} $type="modal">
      <FormRow
        error={errors.password?.message}
        label="New password (min 8 characters)"
      >
        <Input
          type="password"
          id="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          disabled={isPending}
          {...register('password', {
            required: 'This field is required',
            minLength: {
              value: 8,
              message: 'Password needs a minimum of 8 characters',
            },
          })}
        />
      </FormRow>

      <FormRow label="Repeat password" error={errors.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          autoComplete="new-password"
          placeholder="Type the password again"
          disabled={isPending}
          {...register('passwordConfirm', {
            required: 'This field is required',
            validate: (value) =>
              value === getValues().password || 'Passwords need to match',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="reset"
          disabled={isPending}
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isPending}>Change password</Button>
      </FormRow>
    </Form>
  );
}
