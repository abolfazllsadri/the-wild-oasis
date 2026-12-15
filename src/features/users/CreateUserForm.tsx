import { Controller, useForm } from 'react-hook-form';

import {
  ROLE_DESCRIPTIONS,
  ROLE_LABELS,
  ROLES,
  type Role,
} from '@/config/permissions';
import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import Select from '@/ui/form/Select';
import { Button } from '@/ui/primitives/Button';
import { useCreateUser } from './useUserActions';

interface FormValues {
  fullName: string;
  email: string;
  role: Role;
  password: string;
  passwordConfirm: string;
}

interface Props {
  onCloseModal?: () => void;
}

export default function CreateUserForm({ onCloseModal }: Props) {
  const { mutate: createUser, isPending } = useCreateUser();
  const { register, handleSubmit, getValues, watch, formState, control } =
    useForm<FormValues>({ defaultValues: { role: 'staff' } });
  const { errors } = formState;

  function onSubmit({ fullName, email, role, password }: FormValues) {
    createUser(
      { fullName, email, role, password },
      { onSuccess: () => onCloseModal?.() },
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} $type="modal">
      <FormRow label="Full name" error={errors.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          placeholder="e.g. Sara Ahmadi"
          autoComplete="off"
          disabled={isPending}
          {...register('fullName', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="off"
          placeholder="name@example.com"
          disabled={isPending}
          {...register('email', {
            required: 'This field is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Please provide a valid email address',
            },
          })}
        />
      </FormRow>

      <FormRow label="Role" error={errors.role?.message}>
        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <Select
              id="role"
              value={field.value}
              onChange={field.onChange}
              disabled={isPending}
              options={ROLES.map((role) => ({
                value: role,
                label: ROLE_LABELS[role],
              }))}
            />
          )}
        />

        <p>{ROLE_DESCRIPTIONS[watch('role')]}</p>
      </FormRow>

      <FormRow
        error={errors.password?.message}
        label="Temporary password (min 8 characters)"
      >
        <Input
          id="password"
          type="password"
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
        <Button disabled={isPending}>Create user</Button>
      </FormRow>
    </Form>
  );
}
