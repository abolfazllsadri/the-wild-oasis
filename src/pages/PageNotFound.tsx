import styled, { keyframes } from 'styled-components';

import { useMoveBack } from '@/hooks/useMoveBack';
import { popIn } from '@/styles/animations';
import PageTitle from '@/ui/layout/PageTitle';
import { Button } from '@/ui/primitives/Button';
import Heading from '@/ui/primitives/Heading';
import { Link } from 'react-router-dom';

const float = keyframes`
  50% {
    transform: translateY(-1rem);
  }
`;

const StyledPageNotFound = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.6rem;
`;

const Box = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  flex: 0 1 56rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6rem;
  padding: 4.8rem 2.4rem;
  text-align: center;
  animation: ${popIn} 0.4s ease-out;
`;

const Mark = styled.img`
  width: 12rem;
  height: 12rem;
  animation: ${float} 3.5s ease-in-out infinite;
`;

const Code = styled.p`
  font-family: 'Sono', 'Consolas';
  font-size: 6.4rem;
  font-weight: 600;
  line-height: 1;
  color: var(--color-brand-600);
`;

const Text = styled.p`
  color: var(--color-grey-500);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.2rem;
  margin-top: 1.6rem;
`;

export default function PageNotFound() {
  const moveBack = useMoveBack();

  return (
    <StyledPageNotFound>
      <PageTitle title="Page not found" />

      <Box>
        <Mark src="/favicon.svg" alt="" />
        <Code>404</Code>
        <Heading as="h1">Lost in the woods</Heading>
        <Text>The page you are looking for doesn&apos;t exist.</Text>

        <Actions>
          <Button $variation="secondary" $size="large" onClick={moveBack}>
            &larr; Go back
          </Button>
          <Button as={Link} to="/dashboard" $size="large">
            Go to dashboard
          </Button>
        </Actions>
      </Box>
    </StyledPageNotFound>
  );
}
