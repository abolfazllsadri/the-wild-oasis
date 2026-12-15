import { FormFieldContext } from '@/ui/form/formField';
import { Button } from '@/ui/primitives/Button';
import { isValidElement } from 'react';
import styled from 'styled-components';

interface FormRowProps {
  label?: string;
  error?: string;
  children: React.ReactNode;
}

const getId = (child: React.ReactNode) =>
  isValidElement<{ id?: string; name?: string }>(child)
    ? (child.props.id ?? child.props.name)
    : undefined;

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(${Button}) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }

  @media (max-width: 576px) {
    &:has(${Button}) {
      flex-wrap: wrap;
    }
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-text);
`;

export default function FormRow({ label, error, children }: FormRowProps) {
  const id = getId(children);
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
