import './cutout.css';
import { scrapClass } from './scraps';

/** One line of cut-out paper letters. `row` shifts the colors so stacked lines differ. */
export default function CutoutLetters({ text, row }: { text: string; row: number }) {
  return [...text].map((char, i) =>
    char === ' ' ? <i key={i} /> : <b key={i} className={scrapClass(row, i)}>{char}</b>,
  );
}
