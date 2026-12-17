import { IS_DEMO } from '@/config/demo';
import { useDemoLogin } from '@/features/authentication/useDemoLogin';
import { useLogin } from '@/features/authentication/useLogin';
import { useState, type SubmitEvent } from 'react';

import { Form } from '@/ui/form/Form';
import FormRowVertical from '@/ui/form/FormRowVertical';
import { Input } from '@/ui/form/Input';
import { Button } from '@/ui/primitives/Button';
import SpinnerMini from '@/ui/primitives/SpinnerMini';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, isPending } = useLogin();
  const { startDemo, isPending: isStartingDemo } = useDemoLogin();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !password) return;

    login({ email, password }, { onError: () => setPassword('') });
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
          id="email"
          type="email"
          autoComplete="username"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          placeholder="Your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button $size="large" disabled={isPending}>
          {!isPending ? 'Log in' : <SpinnerMini />}
        </Button>
      </FormRowVertical>
    </Form>
  );
}
