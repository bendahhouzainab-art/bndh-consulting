'use client';

import { useState, type FormEvent } from 'react';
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

export default function BookingPanel({ points }: { points: string[] }) {
  const [form, setForm] = useState<BookingRequest>(emptyBookingRequest);
  const [sent, setSent] = useState(false);

  const onField: BookingFieldSetter = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildBookingMailto(form);
    setSent(true);
  };

  return (
    <aside className="booking" id="book" aria-label="Book a consultation">
      <div className="panel">
        <BookingIntro points={points} />

        <form className="book-form" onSubmit={onSubmit}>
          <ContactFields form={form} onField={onField} />
          <QuestionnaireSection form={form} onField={onField} />

          <button type="submit" className="btn btn-ball">
            Book a consultation
          </button>
        </form>

        <BookingHelp sent={sent} />
      </div>
    </aside>
  );
}
