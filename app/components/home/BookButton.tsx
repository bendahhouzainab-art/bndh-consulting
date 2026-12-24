/** The form's "Book a consultation" submit button; faded while the questionnaire is unfinished or the request is sending. */
export default function BookButton({ locked, sending = false }: { locked: boolean; sending?: boolean }) {
  const inactive = locked || sending;
  return (
    <button type="submit" className={`btn btn-ball${inactive ? ' btn-locked' : ''}`} aria-disabled={inactive}>
      {sending ? 'Sending…' : 'Book a consultation'}
    </button>
  );
}
