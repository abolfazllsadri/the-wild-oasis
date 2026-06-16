import styled from 'styled-components';
import { getName, registerLocale } from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';

registerLocale(en);

const StyledFlag = styled.img`
  max-width: 2rem;
  border-radius: var(--border-radius-tiny);
  display: block;
  border: 1px solid var(--color-grey-100);
`;

function Flag({ src = '' }) {
  const countryCode = src.split('/').at(3).replace('.svg', '').toUpperCase();
  const country = countryCode
    ? getName(countryCode, 'en') || 'Unknown'
    : 'country';

  return <StyledFlag src={src} alt={`Flag of ${country}`} />;
}

export default Flag;
