import styled from 'styled-components';

import GlobalStyles from '@/styles/GlobalStyles';
import { Button } from '@/ui/primitives/Button';
import Heading from '@/ui/primitives/Heading';
import type { FallbackProps } from 'react-error-boundary';

const StyledErrorFallback = styled.main`
  height: 100dvh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.8rem;

  @media (max-width: 576px) {
    padding: 1.6rem;
  }
`;

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 4.8rem;
  flex: 0 1 80rem;
  text-align: center;

  & h1 {
    margin-bottom: 1.6rem;
  }

  & p {
    font-family: 'Sono', 'Consolas';
    margin-bottom: 3.2rem;
    color: var(--color-grey-500);
  }

  @media (max-width: 576px) {
    padding: 2.4rem;
  }
`;

export default function ErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <>
      <GlobalStyles />

      <StyledErrorFallback>
        <Box>
          <Heading as="h1">Something went wrong...</Heading>
          <p>{message}</p>

          <Button $size="large" onClick={resetErrorBoundary}>
            Try again
          </Button>
        </Box>
      </StyledErrorFallback>
    </>
  );
}
