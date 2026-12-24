import type { FormEvent } from 'react';
import BookButton from './BookButton';
import BookingError from './BookingError';
import ContactFields from './ContactFields';
import QuestionnaireSection from './QuestionnaireSection';
import { buildBookingMailto, type BookingFieldSetter, type BookingRequest } from './booking';
import type { SendStatus } from './useBookingSubmit';
import type useQuestionnaireGate from './useQuestionnaireGate';

/** The booking form: contact details, athlete questionnaire, any failure notice, and the button. */
export default function BookingForm({
  form,
  onField,
  gate,
  status,
  onSubmit,
}: {
  form: BookingRequest;
  onField: BookingFieldSetter;
  gate: Omit<ReturnType<typeof useQuestionnaireGate>, 'guard'>;
  status: SendStatus;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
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
      {/* Spam trap: people never see it, so only bots tick it. */}
      <input type="checkbox" name="botcheck" className="book-trap" tabIndex={-1} aria-hidden="true" />

      {status === 'failed' && <BookingError mailto={buildBookingMailto(form)} />}
      <BookButton locked={!gate.complete} sending={status === 'sending'} />
    </form>
  );
}
