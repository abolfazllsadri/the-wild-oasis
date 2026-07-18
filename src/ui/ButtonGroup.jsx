import styled from 'styled-components';

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;

  @media (max-width: 576px) {
    flex-wrap: wrap;
    gap: 0.8rem;

    & > * {
      flex: 1;
      min-width: 0;
    }
  }
`;

export default ButtonGroup;
