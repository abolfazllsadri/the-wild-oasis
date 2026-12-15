import { forwardRef, type InputHTMLAttributes } from 'react';
import styled from 'styled-components';

import { useFieldA11y } from '@/ui/form/formField';

const StyledInput = styled.input`
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  padding: 0.8rem 1.2rem;
  box-shadow: var(--shadow-sm);
  width: 100%;

  &:disabled,
  &:disabled &::placeholder {
    user-select: none;
  }

  &::placeholder {
    color: var(--color-grey-500);
  }

  @media (max-width: 576px) {
    min-height: 4rem;
  }
`;

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(function Input(props, ref) {
  return <StyledInput ref={ref} {...useFieldA11y()} {...props} />;
});
