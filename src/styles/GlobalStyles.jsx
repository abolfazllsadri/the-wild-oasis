import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
:root {
  &, &.light-mode {
    /* Neutrals: stone with a faint green cast, to sit well with the brand */
    --color-grey-0: #fff;
    --color-grey-50: #f7f8f5;
    --color-grey-100: #eff1ec;
    --color-grey-200: #e1e5dc;
    --color-grey-300: #c8cfc0;
    --color-grey-400: #9aa293;
    --color-grey-500: #6b7365;
    --color-grey-600: #51594b;
    --color-grey-700: #3a4136;
    --color-grey-800: #272c24;
    --color-grey-900: #161a14;

    --color-blue-100: #e0f2fe;
    --color-blue-700: #0369a1;
    --color-green-100: #dcfce7;
    --color-green-700: #15803d;
    --color-yellow-100: #fef9c3;
    --color-yellow-700: #a16207;
    --color-silver-100: #e5e7eb;
    --color-silver-700: #374151;
    --color-indigo-100: #e0e7ff;
    --color-indigo-700: #4338ca;

    --color-red-100: #fee2e2;
    --color-red-700: #b91c1c;
    --color-red-800: #991b1b;
    /* Red for text and borders: needs more lightness on dark backgrounds */
    --color-red-text: #b91c1c;

    --backdrop-color: rgba(255, 255, 255, 0.1);

    --shadow-sm: 0 1px 2px rgba(22, 26, 20, 0.05);
    --shadow-md: 0 0.4rem 1.6rem rgba(22, 26, 20, 0.07);
    --shadow-lg: 0 2rem 4rem rgba(22, 26, 20, 0.16);
  

    --image-grayscale: 0;
    --image-opacity: 100%;
  }
  
  &.dark-mode {
    --color-grey-0: #161c17;
    --color-grey-50: #0f130f;
    --color-grey-100: #1d241e;
    --color-grey-200: #2b342c;
    --color-grey-300: #3e4a3f;
    --color-grey-400: #5f6d5f;
    --color-grey-500: #8d9a8c;
    --color-grey-600: #b6c0b4;
    --color-grey-700: #d3dbd1;
    --color-grey-800: #e8ede6;
    --color-grey-900: #f4f7f3;

    --color-blue-100: #075985;
    --color-blue-700: #e0f2fe;
    --color-green-100: #166534;
    --color-green-700: #dcfce7;
    --color-yellow-100: #854d0e;
    --color-yellow-700: #fef9c3;
    --color-silver-100: #374151;
    --color-silver-700: #f3f4f6;
    --color-indigo-100: #3730a3;
    --color-indigo-700: #e0e7ff;

    --color-red-100: #fee2e2;
    --color-red-700: #b91c1c;
    --color-red-800: #991b1b;
    --color-red-text: #f87171;

    /* Lighter greens so text and icons keep their contrast on dark */
    --color-brand-500: #4aa077;
    --color-brand-600: #2f7a56;
    --color-brand-700: #286847;
    --color-brand-800: #1f5238;

    --backdrop-color: rgba(0, 0, 0, 0.3);

    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
    --shadow-md: 0 0.4rem 1.6rem rgba(0, 0, 0, 0.35);
    --shadow-lg: 0 2rem 4rem rgba(0, 0, 0, 0.5);

    --image-grayscale: 10%;
    --image-opacity: 90%;
  }

  /* Spruce green, taken from the logo */
  --color-brand-50: #eef6f0;
  --color-brand-100: #d6eadb;
  --color-brand-200: #b0d4ba;
  --color-brand-500: #3f8a63;
  --color-brand-600: #2d6a4f;
  --color-brand-700: #245640;
  --color-brand-800: #1b4332;
  --color-brand-900: #12301f;

  --font-heading: 'Bricolage Grotesque', 'Instrument Sans', sans-serif;
  --font-body: 'Instrument Sans', system-ui, sans-serif;

  --border-radius-tiny: 4px;
  --border-radius-sm: 6px;
  --border-radius-md: 10px;
  --border-radius-lg: 14px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html {
  font-size: 62.5%;
}

body {
  font-family: var(--font-body);
  color: var(--color-grey-700);

  transition: color 0.3s, background-color 0.3s;
  min-height: 100vh;
  line-height: 1.5;
  font-size: 1.6rem;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-grey-200);
  color: var(--color-grey-500);
}

/* Fields always show their ring; buttons and links only for the keyboard */
input:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-brand-600);
  outline-offset: -1px;
}

button:focus-visible,
a:focus-visible,
[tabindex]:focus-visible {
  outline: 2px solid var(--color-brand-600);
  outline-offset: 2px;
}

/* A field that failed validation, set by FormRow */
[aria-invalid='true'] {
  border-color: var(--color-red-text) !important;
}

input[aria-invalid='true']:focus,
textarea[aria-invalid='true']:focus,
select[aria-invalid='true']:focus {
  outline-color: var(--color-red-text);
}

/* Parent selector, finally 😃 */
button:has(svg) {
  line-height: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  hyphens: auto;
}

img {
  max-width: 100%;

  /* For dark mode */
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
}

/* Respect the user's "reduce motion" system setting */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* SCROLLBAR */
::-webkit-scrollbar{
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track{
  background: var(--color-grey-100);
}

::-webkit-scrollbar-thumb {
  background: var(--color-grey-300);
  border-radius: 4px;
}
`;

export default GlobalStyles;
