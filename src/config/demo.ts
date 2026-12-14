import toast from 'react-hot-toast';

/**
 * True in the separate "demo" deployment (see README). That build points at
 * a different Supabase project that holds fake data and is read-only.
 */
export const IS_DEMO = import.meta.env.VITE_DEMO_MODE === 'true';

export const DEMO_READ_ONLY_MESSAGE =
  'This is a read-only demo. Changes are turned off.';

const TOAST_ID = 'demo-read-only';
const QUIET_MS = 2000;
let lastBlockedAt = 0;

if (IS_DEMO) {
  // A blocked write also makes the feature show its own generic error
  // ("Settings could not be updated"). For a moment after a block, other
  // error toasts are dropped so the read-only message is the only one.
  const showError = toast.error.bind(toast);
  toast.error = (message, options) => {
    const isOurs = options?.id === TOAST_ID;
    if (!isOurs && Date.now() - lastBlockedAt < QUIET_MS) return TOAST_ID;
    return showError(message, options);
  };
}

/** Tells the visitor that the action they tried is switched off. */
export function showReadOnlyToast() {
  lastBlockedAt = Date.now();
  // Same id = one toast, even when several requests are blocked together
  toast.error(DEMO_READ_ONLY_MESSAGE, { id: TOAST_ID });
}
