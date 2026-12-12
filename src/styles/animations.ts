import { keyframes } from 'styled-components';

export const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

export const popIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(1.2rem) scale(0.97);
  }
`;

export const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.8rem);
  }
`;
