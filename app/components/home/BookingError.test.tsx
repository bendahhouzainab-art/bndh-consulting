import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import BookingError from './BookingError';

describe('BookingError', () => {
  // The failure is announced to screen readers and links to the email app as a way out.
  it('announces the failure and links to the email app', () => {
    const html = renderToStaticMarkup(<BookingError mailto="mailto:someone@example.com?subject=Hi" />);
    expect(html).toContain('role="alert"');
    expect(html).toContain('<a href="mailto:someone@example.com?subject=Hi">');
  });
});
