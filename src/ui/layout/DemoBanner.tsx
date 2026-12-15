import { IS_DEMO } from '@/config/demo';
import styled from 'styled-components';

const Banner = styled.p`
  margin-bottom: 2.4rem;
  padding: 1rem 1.6rem;
  font-size: 1.3rem;
  color: var(--color-grey-700);
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-left: 4px solid var(--color-brand-600);
  border-radius: var(--border-radius-md);

  & strong {
    font-weight: 600;
  }
`;

/** Tells visitors of the demo site that the data is fake and read-only. */
export default function DemoBanner() {
  if (!IS_DEMO) return null;

  return (
    <Banner role="status">
      <strong>Demo mode.</strong> Everything here is sample data and you can
      only view it. Creating, editing and deleting are turned off.
    </Banner>
  );
}
