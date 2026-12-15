import { HiOutlineLockClosed as LockIcon } from 'react-icons/hi2';
import styled from 'styled-components';

import { useLogout } from '@/features/authentication/useLogout';
import { Button } from '@/ui/primitives/Button';
import Heading from '@/ui/primitives/Heading';

const FullPage = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.4rem 1.6rem;
  background-color: var(--color-grey-50);
`;

const Box = styled.div`
  width: 100%;
  max-width: 46rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  padding: 4.8rem 2.4rem;
  text-align: center;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  & svg {
    width: 4.8rem;
    height: 4.8rem;
    color: var(--color-grey-400);
  }

  & p {
    color: var(--color-grey-500);
    margin-bottom: 0.8rem;
  }
`;

/** Shown to someone who can sign in but has not been given a role yet. */
export default function NoAccess() {
  const { logout, isPending } = useLogout();

  return (
    <FullPage>
      <Box role="alert">
        <LockIcon aria-hidden="true" />

        <Heading as="h2">You don&apos;t have access yet</Heading>

        <p>
          Your account is signed in but has no role. Ask an owner of The Wild
          Oasis to give you one, then sign in again.
        </p>

        <Button
          $variation="secondary"
          onClick={() => logout()}
          disabled={isPending}
        >
          Sign out
        </Button>
      </Box>
    </FullPage>
  );
}
