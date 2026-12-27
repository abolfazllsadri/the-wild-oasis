import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { useUpdateUser } from '@/features/authentication/useUpdateUser';
import { useUser } from '@/features/authentication/useUser';
import { Form } from '@/ui/form/Form';
import FormRowVertical from '@/ui/form/FormRowVertical';
import { Input } from '@/ui/form/Input';
import AuthLayout from '@/ui/layout/AuthLayout';
import { Button } from '@/ui/primitives/Button';
import Spinner from '@/ui/primitives/Spinner';

interface FormValues {
  password: string;
  passwordConfirm: string;
}

/**
 * Opened from the link in an invite or "forgot password" email. Supabase has
 * already signed the person in from that link; here they choose a password.
 */
export default function SetPassword() {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated } = useUser();
  const { updateUser, isUpdating } = useUpdateUser();
  const { register, handleSubmit, getValues, formState } =
    useForm<FormValues>();
  const { errors } = formState;

  if (isLoading) return <Spinner />;

  if (!isAuthenticated)
    return (
      <AuthLayout
        title="This link has expired"
        subtitle="Invite and reset links work once and only for a short time."
      >
        <p>
          Ask an owner to send a new invite, or use{' '}
          <Link
            to="/login"
            style={{ color: 'var(--color-brand-600)', fontWeight: 500 }}
          >
            Forgot your password?
          </Link>{' '}
          on the log in page.
        </p>
      </AuthLayout>
    );

  function onSubmit({ password }: FormValues) {
    updateUser(
      { password },
      { onSuccess: () => navigate('/dashboard', { replace: true }) },
    );
  }

  return (
    <AuthLayout
      title="Choose your password"
      subtitle="You will use it, with your email, to log in from now on."
    >
      <Form
        onSubmit={handleSubmit(onSubmit)}
        style={{ padding: 0, background: 'none', border: 'none' }}
      >
        {/* Hidden on purpose: lets password managers (and the browser) know
    which account this new password belongs to */}
        <input
          type="text"
          name="username"
          autoComplete="username"
          value={user?.email ?? ''}
          readOnly
          hidden
        />

        <FormRowVertical label="New password" error={errors.password?.message}>
          <Input
            type="password"
            id="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            disabled={isUpdating}
            {...register('password', {
              required: 'This field is required',
              minLength: {
                value: 8,
                message: 'Password needs a minimum of 8 characters',
              },
            })}
          />
        </FormRowVertical>

        <FormRowVertical
          label="Repeat password"
          error={errors.passwordConfirm?.message}
        >
          <Input
            type="password"
            id="passwordConfirm"
            placeholder="Type the password again"
            autoComplete="new-password"
            disabled={isUpdating}
            {...register('passwordConfirm', {
              required: 'This field is required',
              validate: (value) =>
                value === getValues().password || 'Passwords need to match',
            })}
          />
        </FormRowVertical>

        <FormRowVertical>
          <Button $size="large" disabled={isUpdating}>
            Save and continue
          </Button>
        </FormRowVertical>
      </Form>
    </AuthLayout>
  );
}
