import { BOOKING_EMAIL } from './booking';

/** Help line under the booking button; after sending it offers the inbox address as a fallback. */
export default function BookingHelp({ sent }: { sent: boolean }) {
  return (
    <p className="help" aria-live="polite">
      {sent ? (
        <>
          Your email app should open with your details filled in — just press send. We&apos;ll
          reply to confirm a time and send you the video call link. If your email app
          didn&apos;t open, email us at <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>.
        </>
      ) : (
        <>Clicking the button opens your email app with your details ready to send.</>
      )}
    </p>
  );
}
