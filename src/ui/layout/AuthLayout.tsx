import Heading from '@/ui/primitives/Heading';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';

const Page = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(32rem, 5fr) 6fr;
  background-color: var(--color-grey-0);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
`;

/* Brand side: always dark green, in light and dark mode alike */
const Brand = styled.aside`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3.2rem;
  /* Room under the text for the ridges */
  padding: 4.8rem 4.8rem 30vh;
  color: #eef6f0;
  background:
    radial-gradient(120% 80% at 80% 0%, #2d6a4f 0%, transparent 60%),
    linear-gradient(180deg, #1b4332 0%, #12301f 100%);

  @media (max-width: 900px) {
    padding: 2.4rem 2.4rem 9.6rem;
    gap: 1.6rem;
  }

  @media (max-width: 576px) {
    padding: 2rem 1.6rem 8rem;
  }
`;

const BrandName = styled(Link)`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
  width: fit-content;
  color: inherit;
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 1.5rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;

  & svg {
    width: 4rem;
    height: auto;
  }
`;

const Pitch = styled.div`
  position: relative;
  z-index: 1;
  max-width: 40rem;

  & h2 {
    font-family: var(--font-heading);
    font-size: 4rem;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  & p {
    margin-top: 1.6rem;
    font-size: 1.6rem;
    line-height: 1.6;
    color: #b0d4ba;
  }

  @media (max-width: 900px) {
    & h2 {
      font-size: 2.6rem;
    }

    & p {
      display: none;
    }
  }
`;

/* Layered ridges, drawn with the same shapes as the logo */
const Ridges = styled.svg`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 46%;
  min-height: 14rem;
  pointer-events: none;
`;

const Side = styled.section`
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 4.8rem 2.4rem;

  @media (max-width: 576px) {
    padding: 3.2rem 1.6rem;
    align-content: start;
  }
`;

const Panel = styled.div`
  width: 100%;
  max-width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  & h1 {
    text-align: left;
    font-size: 3.2rem;
    letter-spacing: -0.02em;
  }

  & p {
    color: var(--color-grey-500);
  }
`;

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Split screen for login-type pages: brand picture on the left, form on the right. */
export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <Page>
      <Brand>
        <BrandName to="/" aria-label="The Wild Oasis, home">
          <svg viewBox="0 0 96 80" aria-hidden="true">
            <path
              d="M2 56 28 14l14 20 10-14 42 36z"
              fill="#b0d4ba"
              opacity="0.45"
            />
            <path d="M2 64 24 30l12 16 14-22 44 40z" fill="#eef6f0" />
            <path
              d="M30 62 48 44l18 18h-5v12H35V62z"
              fill="#1b4332"
              stroke="#eef6f0"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          The Wild Oasis
        </BrandName>

        <Pitch>
          <h2>Everything the lodge needs, in one calm place.</h2>
          <p>
            Bookings, cabins, guests and check-ins for the team that looks after
            them.
          </p>
        </Pitch>

        <Ridges
          viewBox="0 0 600 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 150 120 70l70 60 90-90 120 110 80-60 120 90v90H0z"
            fill="#245640"
            opacity="0.55"
          />
          <path
            d="M0 185 90 120l80 55 110-80 110 90 90-55 120 70v20H0z"
            fill="#1b4332"
            opacity="0.85"
          />
          <path
            d="M0 220v-24l110-60 100 70 120-50 100 50 170-30v44z"
            fill="#0d2418"
          />
        </Ridges>
      </Brand>

      <Side>
        <Panel>
          <Intro>
            <Heading as="h1">{title}</Heading>
            {subtitle && <p>{subtitle}</p>}
          </Intro>
          {children}
        </Panel>
      </Side>
    </Page>
  );
}
