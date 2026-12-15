import { getName, registerLocale } from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';
import styled from 'styled-components';

registerLocale(en);

const StyledFlag = styled.img`
  max-width: 2rem;
  border-radius: var(--border-radius-tiny);
  display: block;
  border: 1px solid var(--color-grey-100);
`;

// Keeps the grid column occupied when a guest has no flag
const NoFlag = styled.span`
  display: block;
  width: 2rem;
  height: 1.4rem;
  border-radius: var(--border-radius-tiny);
  background-color: var(--color-grey-200);
`;

interface FlagProps {
  src?: string | null;
}

export default function Flag({ src }: FlagProps) {
  // Not a default parameter: the database sends null, not undefined
  if (!src) return <NoFlag aria-hidden="true" />;

  const countryCode = (src.split('/').pop() ?? '')
    .replace('.svg', '')
    .toUpperCase();
  const country = getName(countryCode, 'en') || 'Unknown';

  return <StyledFlag src={src} alt={`Flag of ${country}`} />;
}
