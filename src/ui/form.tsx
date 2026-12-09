import styled, { css } from 'styled-components';

interface FormProps {
  $type?: 'regular' | 'modal';
}

export const Form = styled.form<FormProps>`
  font-size: 1.4rem;

  ${(props) =>
    (props.$type ?? 'regular') === 'regular' &&
    css`
      padding: 2.4rem 4rem;
      overflow: hidden;

      /* Box */
      background-color: var(--color-grey-0);
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);

      @media (max-width: 768px) {
        padding: 1.6rem;
      }
    `}

  ${(props) =>
    (props.$type ?? 'regular') === 'modal' &&
    css`
      width: 80rem;
      max-width: 100%;
      max-height: calc(100dvh - 4rem);
      overflow-y: auto;
      overscroll-behavior: contain;

      @media (max-width: 576px) {
        width: 100%;
        max-height: calc(100dvh - 2.4rem);
      }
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
