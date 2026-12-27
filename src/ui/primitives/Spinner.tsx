import styled, { keyframes } from 'styled-components';

const draw = keyframes`
  0% { stroke-dashoffset: 1; }
  55%, 70% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -1; }
`;

const breathe = keyframes`
  50% { opacity: 0.9; }
`;

const Wrapper = styled.div`
  display: grid;
  justify-items: center;
  gap: 1.2rem;
  margin: 4.8rem auto;
  color: var(--color-brand-600);

  .dark-mode & {
    color: var(--color-brand-500);
  }

  & svg {
    width: 8rem;
    height: auto;
    overflow: visible;
  }

  /* Ridge line that draws itself and then wipes out */
  & .ridge {
    fill: none;
    stroke: currentColor;
    stroke-width: 3.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    animation: ${draw} 2s ease-in-out infinite;
  }

  & .fill {
    fill: currentColor;
    opacity: 0.12;
    animation: ${breathe} 2s ease-in-out infinite;
  }

  & .moon {
    fill: currentColor;
    opacity: 0.55;
  }

  @media (max-width: 576px) {
    margin: 2.4rem auto;

    & svg {
      width: 6.4rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    & .ridge {
      animation: none;
      stroke-dashoffset: 0;
    }

    & .fill {
      animation: none;
    }
  }
`;

const Label = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

/**
 * Full-area loader in the brand's shape: a mountain ridge drawn with one line.
 * `pathLength="1"` lets the dash animation use 0..1 whatever the real length is.
 */
export default function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <Wrapper role="status" aria-live="polite">
      <svg viewBox="0 0 80 52" aria-hidden="true">
        <path className="fill" d="M4 48 26 18l11 15 13-24 26 39z" />
        <path
          className="ridge"
          pathLength="1"
          d="M4 48 26 18l11 15 13-24 26 39"
        />
        <circle className="moon" cx="64" cy="10" r="4" />
      </svg>
      <Label>{label}</Label>
    </Wrapper>
  );
}
