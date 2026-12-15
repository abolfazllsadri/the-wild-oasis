import { FormFieldContext } from '@/ui/form/formField';
import styled from 'styled-components';

const StyledFormRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1.2rem 0;

  @media (max-width: 576px) {
    padding: 0.8rem 0;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-text);
`;

interface FormRowVerticalProps {
  label?: string;
  error?: string;
  /** A single field; its `id` links the label and the error message */
  children: React.ReactElement<{ id?: string }>;
}

export default function FormRowVertical({
  label,
  error,
  children,
}: FormRowVerticalProps) {
  const id = children.props.id;
  const errorId = id ? `${id}-error` : undefined;

  return (
    <FormFieldContext.Provider value={{ errorId, invalid: Boolean(error) }}>
      <StyledFormRow>
        {label && <Label htmlFor={id}>{label}</Label>}
        {children}
        {error && (
          <Error id={errorId} role="alert">
            {error}
          </Error>
        )}
      </StyledFormRow>
    </FormFieldContext.Provider>
  );
}
