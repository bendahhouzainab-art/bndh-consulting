import type { Ref } from 'react';
import QuestionnaireTag from './QuestionnaireTag';

/** The one button that opens and closes the "Get to Know the Athlete" questions. */
export default function QuestionnaireToggle({
  open,
  complete,
  nudge,
  onToggle,
  toggleRef,
}: {
  open: boolean;
  complete: boolean;
  nudge: boolean;
  onToggle: () => void;
  toggleRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      ref={toggleRef}
      className={`q-toggle${nudge ? ' q-toggle-nudge' : ''}`}
      aria-expanded={open}
      aria-controls="before-we-meet-questions"
      onClick={onToggle}
    >
      <span className="q-toggle-text">
        <span className="q-toggle-title" id="before-we-meet">
          Get to Know the Athlete
          <QuestionnaireTag complete={complete} />
        </span>
        <span className="q-toggle-sub">
          Share your ambitions and goals so your consultant can tailor the session to your needs.
        </span>
      </span>
      <span className="q-toggle-icon" aria-hidden="true">
        {open ? '−' : '+'}
      </span>
    </button>
  );
}
