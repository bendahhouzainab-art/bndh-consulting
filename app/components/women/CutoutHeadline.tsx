import CutoutLetters from './CutoutLetters';

/** A headline made of cut-out paper letters. Screen readers hear plain text. */
export default function CutoutHeadline({ lines }: { lines: string[] }) {
  return (
    <h1 className="cut" aria-label={lines.join(' ')}>
      {lines.map((line, row) => (
        <span key={line} aria-hidden="true">
          <CutoutLetters text={line} row={row} />
        </span>
      ))}
    </h1>
  );
}
