import { useUpdateUser } from '@/features/authentication/useUpdateUser';
import { useForm } from 'react-hook-form';

import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import { Button } from '@/ui/primitives/Button';

interface FormValues {
  password: string;
  passwordConfirm: string;
}

export default function UpdatePasswordForm() {
  const { register, handleSubmit, formState, getValues, reset, watch } =
    useForm<FormValues>();
  const { errors } = formState;
  const { password = '', passwordConfirm = '' } = watch();

  const { updateUser, isUpdating } = useUpdateUser();

  function onSubmit({ password }: FormValues) {
    updateUser({ password }, { onSuccess: () => reset() });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="New password (min 8 chars)"
        error={errors.password?.message}
      >
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          disabled={isUpdating}
          {...register('password', {
            required: 'This field is required',
            minLength: {
              value: 8,
              message: 'Password needs a minimum of 8 characters',
            },
          })}
        />
      </FormRow>

      <FormRow label="Confirm password" error={errors.passwordConfirm?.message}>
        <Input
          type="password"
          autoComplete="new-password"
          id="passwordConfirm"
          placeholder="Type the password again"
          disabled={isUpdating}
          {...register('passwordConfirm', {
            required: 'This field is required',
            validate: (value) =>
              getValues().password === value || 'Passwords need to match',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          onClick={() => reset()}
          $variation="secondary"
          disabled={
            isUpdating ||
            (password?.trim() === '' && passwordConfirm?.trim() === '')
          }
        >
          Cancel
        </Button>

        <Button disabled={isUpdating}>Update password</Button>
      </FormRow>
    </Form>
  );
}
