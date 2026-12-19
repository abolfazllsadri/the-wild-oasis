import styled, { css } from 'styled-components';

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    font-weight: 600;
    text-align: center;

    @media (max-width: 576px) {
      padding: 0.8rem 1.2rem;
      min-height: 3.6rem;
    }
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;

    @media (max-width: 576px) {
      padding: 1rem 1.4rem;
      min-height: 4rem;
    }
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;

    @media (max-width: 576px) {
      padding: 1rem 2rem;
      min-height: 4.4rem;
    }
  `,
};

const variations = {
  primary: css`
    color: var(--color-brand-50);
    background-color: var(--color-brand-600);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--color-brand-700);
    }
  `,
  secondary: css`
    color: var(--color-grey-600);
    background: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--color-grey-50);
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--color-red-800);
    }
  `,
};

export interface ButtonProps {
  $size?: keyof typeof sizes;
  $variation?: keyof typeof variations;
}

export const Button = styled.button.attrs<ButtonProps>((props) => ({
  $size: props.$size ?? 'medium',
  $variation: props.$variation ?? 'primary',
}))<ButtonProps>`
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    opacity 0.15s ease;

  ${(props) => props.$size && sizes[props.$size]}
  ${(props) => props.$variation && variations[props.$variation]}

  &:disabled,
  &[aria-disabled='true'] {
    cursor: not-allowed;
    opacity: 0.55;
    box-shadow: none;
  }
`;
