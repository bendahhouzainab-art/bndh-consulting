import { useEffect, type RefObject } from 'react';
import { dismissReason } from './menuState';

/** While `open`, calls `onDismiss('escape')` on Escape and `onDismiss('outside')` on a pointer press outside `rootRef`. */
export default function useDismiss(
  open: boolean,
  rootRef: RefObject<HTMLElement | null>,
  onDismiss: (reason: 'escape' | 'outside') => void,
) {
  useEffect(() => {
    if (!open) return;
    // A missing root counts as "inside" so nothing is dismissed before the menu mounts.
    const isInside = (t: unknown) => !rootRef.current || rootRef.current.contains(t as Node);
    const onEvent = (e: Event) => {
      const reason = dismissReason(e as KeyboardEvent, isInside);
      if (reason) onDismiss(reason);
    };
    document.addEventListener('keydown', onEvent);
    document.addEventListener('pointerdown', onEvent);
    return () => {
      document.removeEventListener('keydown', onEvent);
      document.removeEventListener('pointerdown', onEvent);
    };
  }, [open, rootRef, onDismiss]);
}
