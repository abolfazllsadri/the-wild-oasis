import type { InputHTMLAttributes } from 'react';
import styled from 'styled-components';

const StyledCheckbox = styled.div`
  display: flex;
  padding: 0 4px;
  gap: 1.6rem;

  & input[type='checkbox'] {
    height: 2.4rem;
    width: 2.4rem;
    outline-offset: 2px;
    transform-origin: 0;
    accent-color: var(--color-brand-600);
    flex-shrink: 0;
  }

  & input[type='checkbox']:disabled {
    accent-color: var(--color-brand-600);
  }

  & label {
    flex: 1;

    display: flex;
    align-items: center;
    gap: 0.8rem;
  }

  @media (max-width: 576px) {
    gap: 1.2rem;
  }
`;

export default function Checkbox({
  id = '',
  checked,
  onChange,
  children,
  disabled = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <StyledCheckbox>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />

      <label htmlFor={!disabled ? id : ''}>{children}</label>
    </StyledCheckbox>
  );
}
