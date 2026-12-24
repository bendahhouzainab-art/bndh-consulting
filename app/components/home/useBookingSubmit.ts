import { useRef, useState, type FormEvent } from 'react';
import { buildBookingMailto, type BookingRequest } from './booking';
import { sendBooking } from './sendBooking';

export type SendStatus = 'idle' | 'sending' | 'sent' | 'failed';

/**
 * Submits the booking form and tracks how far the request has got. `guard`
 * returns false when the form is not ready to book. `direct` says whether the
 * request is sent from the page or handed to the visitor's email app.
 */
export default function useBookingSubmit(form: BookingRequest, accessKey: string, guard: () => boolean) {
  const [status, setStatus] = useState<SendStatus>('idle');
  const inFlight = useRef(false);
  // Without an access key there is nowhere to send to, so the email app is used.
  const direct = accessKey !== '';

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    if (!guard()) return;
    if (!direct) {
      window.location.href = buildBookingMailto(form);
      setStatus('sent');
      return;
    }
    const botcheck = new FormData(event.currentTarget).has('botcheck');
    inFlight.current = true;
    setStatus('sending');
    const delivered = await sendBooking(form, accessKey, botcheck);
    inFlight.current = false;
    setStatus(delivered ? 'sent' : 'failed');
  };

  return { status, direct, onSubmit };
}
