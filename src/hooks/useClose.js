import { useEffect, useRef } from 'react';

export function useClose(close, listenCapturing = true) {
  const ref = useRef();

  // Escape key handler
  useEffect(() => {
    function handleClose(e) {
      if (ref.current && e.key === 'Escape') close();
    }

    document.addEventListener('keydown', handleClose, listenCapturing);

    return () =>
      document.removeEventListener('keydown', handleClose, listenCapturing);
  }, [ref, close, listenCapturing]);

  // Outside key handler
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) close();
    }

    document.addEventListener('click', handleClick, listenCapturing);

    return () =>
      document.removeEventListener('click', handleClick, listenCapturing);
  }, [ref, close, listenCapturing]);

  return ref;
}
