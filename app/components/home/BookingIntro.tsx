import Icon from './Icon';

/** Booking panel heading, subtitle and checklist of what the consultation includes. */
export default function BookingIntro({ points }: { points: string[] }) {
  return (
    <>
      <h2>Book a consultation</h2>
      <p className="sub">Meet one-on-one with a sports-abroad expert over a video call.</p>
      <ul>
        {points.map((item) => (
          <li key={item}>
            <Icon name="check" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
