import { describe, expect, it } from 'vitest';
import { BOOKING_EMAIL } from '../home/booking';
import { BRAND, contactHref } from './brand';
import { findStory, STORIES } from './stories';

describe('page addresses', () => {
  // Slugs become page addresses, so a repeat would hide a page.
  it('gives every story its own address', () => {
    const slugs = STORIES.map((story) => story.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });
});

describe('findStory', () => {
  // Every story page loads its woman by address.
  it('finds a story by its address', () => {
    expect(findStory('ons-jabeur')?.name).toBe('Ons Jabeur');
  });

  // A wrong or empty address must give nothing, so the page can show not found.
  it('finds nothing for an unknown address', () => {
    expect(findStory('nobody')).toBeUndefined();
    expect(findStory('')).toBeUndefined();
  });
});

describe('contactHref', () => {
  // Podcast messages go to the same inbox as bookings.
  it('writes to the booking inbox', () => {
    expect(contactHref('hello')).toContain(`mailto:${BOOKING_EMAIL}?`);
  });

  // The subject shows the platform name, and symbols survive the link.
  it('puts the platform name and subject in the email', () => {
    expect(decodeURIComponent(contactHref('hello & hi'))).toContain(`subject=${BRAND}: hello & hi`);
    expect(contactHref('hello & hi')).not.toContain('& hi');
  });
});
