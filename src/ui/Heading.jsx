import styled, { css } from 'styled-components';

const Heading = styled.h1`
  font-family: var(--font-heading);
  letter-spacing: -0.015em;
  line-height: 1.4;

  ${(props) =>
    props.as === 'h1' &&
    css`
      font-size: 3.2rem;
      font-weight: 700;
    `}

  ${(props) =>
    props.as === 'h2' &&
    css`
      font-size: 2.2rem;
      font-weight: 600;
    `}
    

  @media (max-width: 576px) {
    ${(props) =>
      props.as === 'h1' &&
      css`
        font-size: 2.4rem;
      `}

    ${(props) =>
      props.as === 'h2' &&
      css`
        font-size: 1.8rem;
      `}
  }
`;

export default Heading;
