import CutoutLetters from './CutoutLetters';
import { initialsOf } from './stories';
import TennisBall from './TennisBall';

/** A woman's initials on the ball, in place of a photo. Decorative: her name is beside it. */
export default function InitialsBall({ name }: { name: string }) {
  return (
    <TennisBall>
      <span className="cut" aria-hidden="true">
        <span>
          <CutoutLetters text={initialsOf(name)} row={0} />
        </span>
      </span>
    </TennisBall>
  );
}
