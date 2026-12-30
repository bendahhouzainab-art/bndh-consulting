import { describe, expect, it } from 'vitest';
import { scrapClass } from './scraps';

describe('scrapClass', () => {
  // The first letter of the first line is always the blue scrap.
  it('starts on the first color', () => {
    expect(scrapClass(0, 0)).toBe('scrap-0');
  });

  // Two letters side by side in one color would read as a single scrap.
  it('never repeats a color on neighboring letters', () => {
    for (let i = 0; i < 20; i++) expect(scrapClass(0, i)).not.toBe(scrapClass(0, i + 1));
  });

  // Stacked lines start on different colors.
  it('shifts the colors on the next line', () => {
    expect(scrapClass(1, 0)).not.toBe(scrapClass(0, 0));
  });

  // The stylesheet has exactly five scrap colors.
  it('only uses the five colors that exist', () => {
    for (let row = 0; row < 6; row++) for (let i = 0; i < 12; i++) expect(scrapClass(row, i)).toMatch(/^scrap-[0-4]$/);
  });
});
