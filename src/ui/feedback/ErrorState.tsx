import { HiOutlineExclamationTriangle as WarningIcon } from 'react-icons/hi2';
import styled from 'styled-components';

import { Button } from '@/ui/primitives/Button';

const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  padding: 4.8rem 1.6rem;
  text-align: center;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  & svg {
    width: 4.8rem;
    height: 4.8rem;
    color: var(--color-red-text);
  }

  & h2 {
    font-size: 2rem;
    font-family: var(--font-heading);
  }

  & p {
    max-width: 44rem;
    color: var(--color-grey-500);
  }
`;

interface Props {
  resourceName: string;
  onRetry?: () => void;
}

/** Shown when a request fails: says what happened and offers a way forward. */
export default function ErrorState({ resourceName, onRetry }: Props) {
  return (
    <Box role="alert">
      <WarningIcon aria-hidden="true" />

      <h2>Couldn&apos;t load {resourceName}</h2>

      <p>
        Check your connection and try again. If it keeps happening, sign out and
        back in.
      </p>

      {onRetry && (
        <Button $variation="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </Box>
  );
}
