import { useRef, useState } from 'react';
import { isQuestionnaireComplete, type BookingRequest } from './booking';

/**
 * Holds the athlete questionnaire's open / nudge state and decides whether the
 * booking form may submit. `guard()` returns true when booking can go ahead;
 * otherwise it opens the questionnaire, shows the nudge, and brings the toggle
 * into view and focus.
 */
export default function useQuestionnaireGate(form: BookingRequest) {
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const complete = isQuestionnaireComplete(form);

  const guard = (): boolean => {
    if (complete) return true;
    setOpen(true);
    setNudge(true);
    toggleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toggleRef.current?.focus({ preventScroll: true });
    return false;
  };

  return { open, setOpen, nudge, complete, toggleRef, guard };
}
