import { useFieldA11y } from '@/ui/form/formField';
import { forwardRef, type SelectHTMLAttributes } from 'react';
import styled from 'styled-components';

const StyledSelect = styled.select<{
  $type?: 'white';
  $empty?: boolean;
}>`
  /* The "choose one" option reads as a hint, not as a value */
  color: ${(props) => (props.$empty ? 'var(--color-grey-500)' : 'inherit')};

  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid
    ${(props) =>
      props.$type === 'white'
        ? 'var(--color-grey-100)'
        : 'var(--color-grey-300)'};
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  font-weight: 500;
  box-shadow: var(--shadow-sm);

  @media (max-width: 576px) {
    width: 100%;
    min-height: 4rem;
  }
`;

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string | number; label: string | null }[];
  $type?: 'white';
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, value = '', onChange, id = '', ...props },
  ref,
) {
  return (
    <StyledSelect
      ref={ref}
      id={id}
      value={value}
      onChange={onChange}
      $empty={value === ''}
      {...useFieldA11y()}
      {...props}
    >
      {options.map((option) => (
        <option
          value={option.value}
          key={option.value}
          style={{ color: 'var(--color-grey-700)' }}
        >
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
});

export default Select;
