'use client';

import { useState, type FormEvent } from 'react';
import BookButton from './BookButton';
import BookingHelp from './BookingHelp';
import BookingIntro from './BookingIntro';
import ContactFields from './ContactFields';
import QuestionnaireSection from './QuestionnaireSection';
import {
  buildBookingMailto,
  emptyBookingRequest,
  type BookingFieldSetter,
  type BookingRequest,
} from './booking';
import useQuestionnaireGate from './useQuestionnaireGate';

export default function BookingPanel({ points }: { points: string[] }) {
  const [form, setForm] = useState<BookingRequest>(emptyBookingRequest);
  const [sent, setSent] = useState(false);
  const gate = useQuestionnaireGate(form);

  const onField: BookingFieldSetter = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Not ready to book yet: the gate sends them to the questionnaire instead.
    if (!gate.guard()) return;
    window.location.href = buildBookingMailto(form);
    setSent(true);
  };

  return (
    <aside className="booking" id="book" aria-label="Book a consultation">
      <div className="panel">
        <BookingIntro points={points} />

        <form className="book-form" onSubmit={onSubmit}>
          <ContactFields form={form} onField={onField} />
          <QuestionnaireSection
            form={form}
            onField={onField}
            open={gate.open}
            onToggle={gate.setOpen}
            complete={gate.complete}
            nudge={gate.nudge}
            toggleRef={gate.toggleRef}
          />

          <BookButton locked={!gate.complete} />
        </form>

        <BookingHelp sent={sent} />
      </div>
    </aside>
  );
}
