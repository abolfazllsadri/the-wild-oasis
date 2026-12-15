import { useEffect, useRef } from 'react';

export function useClose<T extends HTMLElement = HTMLElement>(
  close: () => void,
  listenCapturing = true,
) {
  const ref = useRef<T>(null);

  // Escape key handler
  useEffect(() => {
    function handleClose(e: KeyboardEvent) {
      if (ref.current && e.key === 'Escape') close();
    }

    document.addEventListener('keydown', handleClose, listenCapturing);

    return () =>
      document.removeEventListener('keydown', handleClose, listenCapturing);
  }, [ref, close, listenCapturing]);

  // Outside click handler
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    }

    document.addEventListener('click', handleClick, listenCapturing);

    return () =>
      document.removeEventListener('click', handleClick, listenCapturing);
  }, [ref, close, listenCapturing]);

  return ref;
}
