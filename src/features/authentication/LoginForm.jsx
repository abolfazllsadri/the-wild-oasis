import { useState } from 'react';
import { useLogin } from './useLogin';
import { useDemoLogin } from './useDemoLogin';
import { IS_DEMO } from '@/config/demo';

import { Button } from '@/ui/button';
import { Form } from '@/ui/form';
import FormRowVertical from '@/ui/FormRowVertical';
import { Input } from '@/ui/input';
import SpinnerMini from '@/ui/SpinnerMini';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, isLoading } = useLogin();
  const { startDemo, isLoading: isStartingDemo } = useDemoLogin();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;

    login(
      { email, password },
      {
        // Keep the email so a typo in the password is a one-field fix
        onError: () => setPassword(''),
      },
    );
  }

  // The demo site has no accounts: every visitor gets their own read-only one
  if (IS_DEMO)
    return (
      <Form as="div">
        <FormRowVertical>
          <Button
            $size="large"
            onClick={() => startDemo()}
            disabled={isStartingDemo}
          >
            {!isStartingDemo ? 'Explore the demo' : <SpinnerMini />}
          </Button>
        </FormRowVertical>
      </Form>
    );

  return (
    <Form method="POST" onSubmit={handleSubmit}>
      <FormRowVertical label="Email address">
        <Input
          type="email"
          id="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>

      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button $size="large" disabled={isLoading}>
          {!isLoading ? 'Log in' : <SpinnerMini />}
        </Button>
      </FormRowVertical>
    </Form>
  );
}
