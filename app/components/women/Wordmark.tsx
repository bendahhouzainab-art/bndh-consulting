import { BRAND } from './brand';
import CutoutLetters from './CutoutLetters';
import { display } from './displayFont';
import TennisBall from './TennisBall';

/** The mini logo: the big title in small, cut-out letters stacked on the ball. */
export default function Wordmark() {
  return (
    <span className={`wordmark ${display.variable}`} role="img" aria-label={BRAND}>
      <TennisBall>
        <span className="cut">
          {BRAND.split(' ').map((word, row) => (
            <span key={word}>
              <CutoutLetters text={word} row={row} />
            </span>
          ))}
        </span>
      </TennisBall>
    </span>
  );
}
