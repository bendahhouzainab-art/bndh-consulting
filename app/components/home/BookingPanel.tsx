'use client';

import { useState } from 'react';
import BookingForm from './BookingForm';
import BookingHelp from './BookingHelp';
import BookingIntro from './BookingIntro';
import BookingSent from './BookingSent';
import { emptyBookingRequest, type BookingFieldSetter, type BookingRequest } from './booking';
import { BOOKING_ACCESS_KEY } from './sendBooking';
import useBookingSubmit from './useBookingSubmit';
import useQuestionnaireGate from './useQuestionnaireGate';

export default function BookingPanel({
  points,
  accessKey = BOOKING_ACCESS_KEY,
}: {
  points: string[];
  accessKey?: string;
}) {
  const [form, setForm] = useState<BookingRequest>(emptyBookingRequest);
  const { guard, ...gate } = useQuestionnaireGate(form);
  const { status, direct, onSubmit } = useBookingSubmit(form, accessKey, guard);

  const onField: BookingFieldSetter = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <aside className="booking" id="book" aria-label="Book a consultation">
      <div className="panel">
        {direct && status === 'sent' ? (
          <BookingSent email={form.email} />
        ) : (
          <>
            <BookingIntro points={points} />
            <BookingForm form={form} onField={onField} gate={gate} status={status} onSubmit={onSubmit} />
            <BookingHelp sent={status === 'sent'} direct={direct} />
          </>
        )}
      </div>
    </aside>
  );
}
