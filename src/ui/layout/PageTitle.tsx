/**
 * Sets the browser tab title for the page it is rendered in.
 * React 19 moves a <title> found anywhere in the tree into <head>, so no
 * extra library (react-helmet) or useEffect is needed.
 */
export const APP_NAME = 'The Wild Oasis';

export default function PageTitle({ title }: { title: string }) {
  return <title>{`${title} · ${APP_NAME}`}</title>;
}
