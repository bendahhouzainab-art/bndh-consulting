import { useEffect, useRef } from 'react';

/** Returns a ref whose element is focused and centred on screen once, when it first appears. */
export default function useRevealOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: 'center' });
  }, []);

  return ref;
}
