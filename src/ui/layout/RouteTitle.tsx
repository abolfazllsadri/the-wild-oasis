import { APP_NAME, getRouteTitle } from '@/config/routeTitles';
import { useLocation } from 'react-router';

/**
 * Sets the browser tab title from the URL. React 19 moves a <title> found
 * anywhere in the tree into <head>, so no helmet library is needed.
 */
export default function RouteTitle() {
  const { pathname } = useLocation();
  return <title>{`${getRouteTitle(pathname)} · ${APP_NAME}`}</title>;
}
