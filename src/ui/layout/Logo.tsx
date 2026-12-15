import { Link } from 'react-router-dom';
import styled from 'styled-components';

const StyledLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  color: var(--color-brand-700);

  /* The mark and the wordmark use the theme tokens, so no separate dark file */
  .dark-mode & {
    color: var(--color-brand-500);
  }

  @media (max-width: 768px) {
    flex-direction: row;
    gap: 0.8rem;
  }
`;

const Mark = styled.svg`
  height: 7.2rem;
  width: auto;
  display: block;

  @media (max-width: 1000px) {
    height: 5.6rem;
  }

  @media (max-width: 768px) {
    height: 3.6rem;
  }
`;

const Wordmark = styled.span`
  font-family: var(--font-heading, inherit);
  font-weight: 600;
  font-size: 1.5rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--color-grey-800);
  white-space: nowrap;

  @media (max-width: 768px) {
    display: none;
  }
`;

/**
 * Simplified mark (mountains, chalet, pine) drawn with a few flat shapes so it
 * stays readable at 32px. Colors come from `currentColor` and theme tokens.
 */
export default function Logo() {
  return (
    <Link to="/" aria-label="The Wild Oasis, home">
      <StyledLogo>
        <Mark viewBox="0 0 96 80" role="img" aria-hidden="true">
          {/* Far ridge */}
          <path
            d="M2 56 28 14l14 20 10-14 42 36z"
            fill="currentColor"
            opacity="0.35"
          />
          {/* Near ridge */}
          <path d="M2 64 24 30l12 16 14-22 44 40z" fill="currentColor" />
          {/* Chalet */}
          <path
            d="M30 62 48 44l18 18h-5v12H35V62z"
            fill="var(--color-grey-0)"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect
            x="44"
            y="64"
            width="8"
            height="10"
            rx="1"
            fill="currentColor"
          />
          {/* Pine */}
          <path
            d="M76 46 68 58h5l-7 10h20l-7-10h5z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M76 68v7" stroke="currentColor" strokeWidth="3" />
        </Mark>
        <Wordmark>The Wild Oasis</Wordmark>
      </StyledLogo>
    </Link>
  );
}
