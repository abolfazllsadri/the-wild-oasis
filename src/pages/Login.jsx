import LoginForm from '@/features/authentication/LoginForm';
import Heading from '@/ui/Heading';
import Logo from '@/ui/Logo';
import styled from 'styled-components';
import { IS_DEMO } from '@/config/demo';

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50);

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    padding: 2.4rem;
    gap: 2.4rem;
  }
`;

export default function Login() {
  return (
    <LoginLayout>
      <Logo />
      <Heading as="h4">
        {IS_DEMO ? 'Try The Wild Oasis admin panel' : 'Log in to your account'}
      </Heading>
      <LoginForm />
    </LoginLayout>
  );
}
