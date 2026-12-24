import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import BookingSent from './BookingSent';

describe('BookingSent', () => {
  // The visitor sees the address the reply will go to, so a typo is noticeable.
  it('shows the address the reply will go to', () => {
    const html = renderToStaticMarkup(<BookingSent email="amina@example.com" />);
    expect(html).toContain('<strong>amina@example.com</strong>');
  });

  // The heading can take focus from code without joining the tab order.
  it('lets the heading take focus', () => {
    expect(renderToStaticMarkup(<BookingSent email="amina@example.com" />)).toContain('<h2 tabindex="-1">');
  });
});
