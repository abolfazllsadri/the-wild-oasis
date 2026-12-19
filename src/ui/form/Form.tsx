import styled, { css } from 'styled-components';

interface FormProps {
  $type?: 'regular' | 'modal';
}

export const Form = styled.form.attrs<FormProps>((props) => ({
  $type: props.$type ?? 'regular',
}))<FormProps>`
  /* Clip only the regular box (rounded corners); a modal form must not clip its own buttons */
  overflow: ${(props) => (props.$type === 'regular' ? 'hidden' : 'visible')};
  font-size: 1.4rem;

  ${(props) =>
    (props.$type ?? 'regular') === 'regular' &&
    css`
      padding: 2.4rem 4rem;

      /* Box */
      background-color: var(--color-grey-0);
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);
    `}

  ${(props) =>
    (props.$type ?? 'regular') === 'modal' &&
    css`
      width: 80rem;
      max-width: 100%;
    `}

  @media (max-width: 768px) {
    ${(props) =>
      (props.$type ?? 'regular') === 'regular' &&
      css`
        padding: 1.6rem;
      `}
  }

  @media (max-width: 576px) {
    ${(props) =>
      (props.$type ?? 'regular') === 'modal' &&
      css`
        width: 100%;
      `}
  }
`;
