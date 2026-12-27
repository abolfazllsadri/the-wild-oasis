import { IS_DEMO } from '@/config/demo';
import { useDemoLogin } from '@/features/authentication/useDemoLogin';
import { useLogin } from '@/features/authentication/useLogin';
import { useState, type SubmitEvent } from 'react';

import { useRequestPasswordReset } from '@/features/authentication/useRequestPasswordReset';
import { Form } from '@/ui/form/Form';
import FormRowVertical from '@/ui/form/FormRowVertical';
import { Input } from '@/ui/form/Input';
import { Button } from '@/ui/primitives/Button';
import ButtonText from '@/ui/primitives/ButtonText';
import SpinnerMini from '@/ui/primitives/SpinnerMini';
import styled from 'styled-components';

const AuthForm = styled(Form)`
  padding: 0;
  background: none;
  border: none;
  border-radius: 0;
  font-size: 1.5rem;
`;

const Links = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: -0.4rem;
`;

const Notice = styled.p`
  padding: 1.2rem 1.6rem;
  border-radius: var(--border-radius-md);
  background-color: var(--color-brand-50);
  color: var(--color-brand-800);
  line-height: 1.5;

  .dark-mode & {
    background-color: var(--color-grey-100);
    color: var(--color-grey-700);
  }
`;

const DemoNote = styled(Notice)`
  font-size: 1.4rem;
`;

interface Props {
  isForgot: boolean;
  onForgotChange: (value: boolean) => void;
}

export default function LoginForm({ isForgot, onForgotChange }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {
    requestReset,
    isPending: isSending,
    isSent,
  } = useRequestPasswordReset();

  const { login, isPending } = useLogin();
  const { startDemo, isPending: isStartingDemo } = useDemoLogin();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;

    if (isForgot) return requestReset(email.trim());
    if (!password) return;

    login({ email, password }, { onError: () => setPassword('') });
  }

  // The demo site has no accounts: every visitor gets their own read-only one
  if (IS_DEMO)
    return (
      <AuthForm as="div">
        <DemoNote>
          This is a read-only demo with sample data. Look around freely: nothing
          you do is saved.
        </DemoNote>

        <FormRowVertical>
          <Button
            $size="large"
            onClick={() => startDemo()}
            disabled={isStartingDemo}
          >
            {!isStartingDemo ? 'Explore the demo' : <SpinnerMini />}
          </Button>
        </FormRowVertical>
      </AuthForm>
    );

  if (isForgot)
    return (
      <AuthForm method="POST" onSubmit={handleSubmit}>
        {isSent ? (
          <Notice role="status">
            If an account exists for {email}, a link to choose a new password is
            on its way. It can take a minute to arrive.
          </Notice>
        ) : (
          <>
            <FormRowVertical label="Email address">
              <Input
                type="email"
                id="email"
                placeholder="name@example.com"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSending}
              />
            </FormRowVertical>

            <FormRowVertical>
              <Button $size="large" disabled={isSending}>
                {!isSending ? 'Send reset link' : <SpinnerMini />}
              </Button>
            </FormRowVertical>
          </>
        )}

        <Links style={{ justifyContent: 'flex-start', marginTop: '16px' }}>
          <ButtonText type="button" onClick={() => onForgotChange(false)}>
            &larr; Back to log in
          </ButtonText>
        </Links>
      </AuthForm>
    );

  return (
    <AuthForm method="POST" onSubmit={handleSubmit}>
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

      <Links>
        <ButtonText type="button" onClick={() => onForgotChange(true)}>
          Forgot your password?
        </ButtonText>
      </Links>

      <FormRowVertical>
        <Button $size="large" disabled={isPending}>
          {!isPending ? 'Log in' : <SpinnerMini />}
        </Button>
      </FormRowVertical>
    </AuthForm>
  );
}
