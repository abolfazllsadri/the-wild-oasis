import { Button } from '@/ui/primitives/Button';
import styled from 'styled-components';
import Heading from '../primitives/Heading';

const StyledConfirmDelete = styled.div`
  width: 40rem;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }

  @media (max-width: 576px) {
    & div {
      flex-wrap: wrap;
    }

    & div button {
      flex: 1;
    }
  }
`;

/**
 * `onCloseModal` is added by Modal.Window.
 * @param {{
 *   resourceName: string,
 *   onConfirm: () => void,
 *   disabled?: boolean,
 *   onCloseModal?: () => void,
 * }} props
 */
export default function ConfirmDelete({
  resourceName,
  onConfirm,
  disabled,
  onCloseModal,
}) {
  return (
    <StyledConfirmDelete>
      <Heading as="h3">Delete {resourceName}</Heading>
      <p>
        Are you sure you want to delete this {resourceName} permanently? This
        action cannot be undone.
      </p>

      <div>
        <Button
          $variation="secondary"
          disabled={disabled}
          onClick={onCloseModal}
        >
          Cancel
        </Button>

        <Button $variation="danger" disabled={disabled} onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </StyledConfirmDelete>
  );
}
