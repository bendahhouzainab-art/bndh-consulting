/** The motto in marker pen: it writes itself, then gets underlined and circled. */
export default function Handwritten() {
  return (
    <p className="hand">
      <span className="l1">
        She{' '}
        <span className="mark">
          made it.
          <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M4 14C70 4 190 3 294 9C200 10 110 15 48 25C120 18 190 18 250 21" />
          </svg>
        </span>
      </span>{' '}
      <span className="l2">
        So can{' '}
        <span className="mark circled">
          you.
          <svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M128 9C62 0 8 24 6 62C5 100 62 116 112 112C166 107 197 82 193 54C188 20 132 6 74 17" />
          </svg>
        </span>
      </span>
    </p>
  );
}
