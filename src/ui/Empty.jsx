import styled from 'styled-components';

const StyledEmpty = styled.p`
  @media (max-width: 576px) {
    padding: 1.6rem;
    font-size: 1.4rem;
  }
`;

function Empty({ resourceName }) {
  return <StyledEmpty>No {resourceName} could be found.</StyledEmpty>;
}

export default Empty;
