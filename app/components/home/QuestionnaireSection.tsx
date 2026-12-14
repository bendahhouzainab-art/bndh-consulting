import { useState, type Ref } from 'react';
import GoalQuestions from './GoalQuestions';
import QuestionnaireNudge from './QuestionnaireNudge';
import QuestionnaireToggle from './QuestionnaireToggle';
import SchoolQuestions from './SchoolQuestions';
import SportLevelQuestions from './SportLevelQuestions';
import type { BookingFieldSetter, BookingRequest } from './booking';

/**
 * The athlete questionnaire inside the booking form — required before booking.
 * Collapsed into a single button by default; clicking it reveals the questions.
 * Pass `open`/`onToggle` to control it from the form; otherwise it manages itself.
 */
export default function QuestionnaireSection({
  form,
  onField,
  defaultOpen = false,
  open: openProp,
  onToggle,
  complete = false,
  nudge = false,
  toggleRef,
}: {
  form: BookingRequest;
  onField: BookingFieldSetter;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  complete?: boolean;
  nudge?: boolean;
  toggleRef?: Ref<HTMLButtonElement>;
}) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const open = openProp ?? ownOpen;
  const toggle = () => {
    setOwnOpen(!open);
    onToggle?.(!open);
  };

  return (
    <div className="questionnaire">
      <QuestionnaireToggle open={open} complete={complete} nudge={nudge} onToggle={toggle} toggleRef={toggleRef} />
      {nudge && !complete && <QuestionnaireNudge />}

      {open && (
        <div className="q-body" id="before-we-meet-questions" role="group" aria-labelledby="before-we-meet">
          <SportLevelQuestions form={form} onField={onField} />
          <SchoolQuestions form={form} onField={onField} />
          <GoalQuestions form={form} onField={onField} />
        </div>
      )}
    </div>
  );
}
