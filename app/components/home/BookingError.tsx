/** Shown when a request could not be delivered; the visitor's answers are still in the form. */
export default function BookingError({ mailto }: { mailto: string }) {
  return (
    <p className="book-error" role="alert">
      <strong>Your request wasn&apos;t sent.</strong> Your answers are still here. Try the button again, or{' '}
      <a href={mailto}>send it from your email app</a>.
    </p>
  );
}
