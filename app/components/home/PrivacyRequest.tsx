import { BOOKING_EMAIL, emailHref } from './booking';

/** How visitors ask to see, correct or delete what they sent. */
export default function PrivacyRequest() {
  return (
    <section>
      <h2>See, correct or delete your details</h2>
      <p>
        Email us at <a href={emailHref('My personal details')}>{BOOKING_EMAIL}</a> and tell us what you would like.
      </p>
    </section>
  );
}
