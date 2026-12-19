import styled, { css } from 'styled-components';

interface RowProps {
  $type?: 'vertical' | 'horizontal';
}

const Row = styled.div.attrs<RowProps>((props) => ({
  $type: props.$type ?? 'vertical',
}))<RowProps>`
  display: flex;

  flex-wrap: wrap;
  gap: 1.2rem 2.4rem;

  & > :first-child {
    flex: 0 0 auto;
    max-width: 100%;
  }

  ${(props) =>
    props.$type === 'horizontal' &&
    css`
      justify-content: space-between;
      align-items: center;
    `}

  ${(props) =>
    props.$type === 'vertical' &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
`;

export default Row;
