import styled from 'styled-components';

const Tag = styled.span<{ $type: string }>`
  width: fit-content;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 0.4rem 1.2rem;
  border-radius: 100px;
  /* "checked in" reads better as "Checked in" than all capitals */
  &::first-letter {
    text-transform: uppercase;
  }

  /* Make these dynamic, based on the received prop */
  color: var(--color-${(props) => props.$type}-700);
  background-color: var(--color-${(props) => props.$type}-100);

  @media (max-width: 576px) {
    font-size: 1rem;
    padding: 0.3rem 0.8rem;
  }
`;

export default Tag;
