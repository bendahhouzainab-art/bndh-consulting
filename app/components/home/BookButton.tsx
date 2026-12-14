/** The form's "Book a consultation" submit button; faded while the questionnaire is unfinished. */
export default function BookButton({ locked }: { locked: boolean }) {
  return (
    <button type="submit" className={`btn btn-ball${locked ? ' btn-locked' : ''}`} aria-disabled={locked}>
      Book a consultation
    </button>
  );
}
