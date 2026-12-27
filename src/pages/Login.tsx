import { IS_DEMO } from '@/config/demo';
import LoginForm from '@/features/authentication/LoginForm';
import AuthLayout from '@/ui/layout/AuthLayout';
import { useState } from 'react';

export default function Login() {
  const [isForgot, setIsForgot] = useState(false);

  const title = IS_DEMO
    ? 'Try the admin panel'
    : isForgot
      ? 'Reset your password'
      : 'Welcome back';

  const subtitle = IS_DEMO
    ? 'See how a lodge team runs bookings, cabins and guests.'
    : isForgot
      ? 'Enter your email and we will send you a link to choose a new password.'
      : 'Log in to manage bookings, cabins and guests.';

  return (
    <AuthLayout title={title} subtitle={subtitle}>
      <LoginForm isForgot={isForgot} onForgotChange={setIsForgot} />
    </AuthLayout>
  );
}
