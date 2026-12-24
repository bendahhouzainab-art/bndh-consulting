import Icon from './Icon';
import useRevealOnMount from './useRevealOnMount';

/** Confirmation that replaces the booking form once the request has been delivered. */
export default function BookingSent({ email }: { email: string }) {
  // The long form has just gone, so bring the confirmation into view.
  const headingRef = useRevealOnMount<HTMLHeadingElement>();

  return (
    <div className="book-sent">
      <span className="book-sent-mark">
        <Icon name="check" />
      </span>
      <h2 ref={headingRef} tabIndex={-1}>
        Request sent
      </h2>
      <p>
        Thank you. We&apos;ll be in touch soon at <strong>{email}</strong> to set up your video call.
      </p>
    </div>
  );
}
