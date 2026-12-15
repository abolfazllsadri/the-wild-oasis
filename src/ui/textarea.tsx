import { forwardRef, type TextareaHTMLAttributes } from 'react';
import styled from 'styled-components';

import { useFieldA11y } from './formField';

const StyledTextarea = styled.textarea`
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  width: 100%;
  height: 8rem;
  resize: vertical;

  &::placeholder {
    color: var(--color-grey-500);
  }

  @media (max-width: 576px) {
    min-height: 4rem;
  }
`;

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea(props, ref) {
  return <StyledTextarea ref={ref} {...useFieldA11y()} {...props} />;
});
