import styled from 'styled-components';

const ButtonIcon = styled.button`
  background: none;
  border: none;
  padding: 0.6rem;
  border-radius: var(--border-radius-sm);
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background-color: var(--color-grey-100);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-brand-600);
  }

  @media (max-width: 576px) {
    padding: 0.8rem;
    min-height: 3.6rem;
    min-width: 3.6rem;
  }
`;

export default ButtonIcon;
