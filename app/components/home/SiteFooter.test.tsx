import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SiteFooter from './SiteFooter';
import { BOOKING_EMAIL } from './booking';

/** Where the footer link with this label leads. */
function footerLink(label: string): string | undefined {
  const links = renderToStaticMarkup(<SiteFooter />).matchAll(/<a\b[^>]*?\shref="([^"]*)"[^>]*>([^<]*)<\/a>/g);
  return [...links].find(([, , text]) => text === label)?.[1];
}

describe('SiteFooter', () => {
  // Contact writes to the same inbox as bookings.
  it('opens an email to the booking inbox from Contact', () => {
    expect(footerLink('Contact')).toMatch(new RegExp(`^mailto:${BOOKING_EMAIL}\\?subject=.+`));
  });

  // Privacy leads to the page that explains what happens to visitors' details.
  it('leads to the privacy page from Privacy', () => {
    expect(footerLink('Privacy')).toBe('/privacy');
  });

  // Both links used to go nowhere.
  it('has no link without a destination', () => {
    expect(renderToStaticMarkup(<SiteFooter />)).not.toMatch(/href="#?"/);
  });
});
