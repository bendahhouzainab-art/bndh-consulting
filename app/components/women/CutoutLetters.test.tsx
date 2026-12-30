import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { BRAND } from './brand';
import CutoutHeadline from './CutoutHeadline';
import CutoutLetters from './CutoutLetters';
import Wordmark from './Wordmark';

// Fonts are set up by the site build, which does not run here.
vi.mock('next/font/local', () => ({ default: () => ({ variable: 'font' }) }));

describe('CutoutLetters', () => {
  // Each letter gets its own scrap; a space is a gap, not a colored scrap.
  it('makes one scrap per letter and a gap per space', () => {
    const html = renderToStaticMarkup(<CutoutLetters text="So can" row={0} />);
    expect(html.match(/<b /g)).toHaveLength(5);
    expect(html.match(/<i>/g)).toHaveLength(1);
  });
});

describe('CutoutHeadline', () => {
  // Screen readers should hear the words once, not letter by letter.
  it('reads as plain words and hides the loose letters', () => {
    const html = renderToStaticMarkup(<CutoutHeadline lines={['Her', 'Way']} />);
    expect(html).toContain('aria-label="Her Way"');
    expect(html.match(/<span aria-hidden="true">/g)).toHaveLength(2);
  });
});

describe('Wordmark', () => {
  // The logo is announced by the platform name.
  it('is an image named after the platform', () => {
    const html = renderToStaticMarkup(<Wordmark />);
    expect(html).toContain(`role="img" aria-label="${BRAND}"`);
  });
});
