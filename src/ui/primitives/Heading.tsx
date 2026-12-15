import styled, { css } from 'styled-components';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4';

/**
 * The visual style follows the `as` prop (h1-h4), not the default tag, so
 * always pass `as`. `h4` is the centred, larger variant used on the login page.
 */
const Heading = styled.h1<{ as?: HeadingTag }>`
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

  ${(props) =>
    props.as === 'h3' &&
    css`
      font-size: 2rem;
      font-weight: 500;
    `}
    
  ${(props) =>
    props.as === 'h4' &&
    css`
      font-size: 3rem;
      font-weight: 600;
      text-align: center;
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

    ${(props) =>
      props.as === 'h3' &&
      css`
        font-size: 1.8rem;
      `}
    
    ${(props) =>
      props.as === 'h4' &&
      css`
        font-size: 2.4rem;
      `}
  }
`;

export default Heading;
