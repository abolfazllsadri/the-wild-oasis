import { getAlpha2Code, getNames, registerLocale } from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';

registerLocale(en);

export const COUNTRY_NAMES = Object.values(getNames('en')).sort((a, b) =>
  a.localeCompare(b),
);

/** Flag image URL for a country name, or null when the name is unknown. */
export function getFlagUrl(countryName: string | null | undefined) {
  const code = countryName ? getAlpha2Code(countryName, 'en') : undefined;
  return code ? `https://flagcdn.com/${code.toLowerCase()}.svg` : null;
}
