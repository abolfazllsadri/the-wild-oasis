import styled, { css } from 'styled-components';

interface RowProps {
  $type?: 'vertical' | 'horizontal';
}

const Row = styled.div<RowProps>`
  display: flex;

  ${(props) =>
    (props.$type ?? 'vertical') === 'horizontal' &&
    css`
      justify-content: space-between;
      align-items: center;
    `}

  ${(props) =>
    (props.$type ?? 'vertical') === 'vertical' &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}

@media (max-width: 1000px) {
    ${(props) =>
      (props.$type ?? 'vertical') === 'horizontal' &&
      css`
        flex-wrap: wrap;
        gap: 1.2rem;
      `}
  }
`;

export default Row;
