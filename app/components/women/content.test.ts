import { describe, expect, it } from 'vitest';
import { BOOKING_EMAIL } from '../home/booking';
import { BRAND, contactHref } from './brand';
import { findGuide, GUIDES, guidesFor } from './guides';
import { findStory, STORIES } from './stories';

describe('page addresses', () => {
  // Slugs become page addresses, so a repeat would hide a page.
  it('gives every story and guide its own address', () => {
    for (const list of [STORIES, GUIDES]) {
      const slugs = list.map((item) => item.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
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

describe('findGuide', () => {
  // Every guide page loads its guide by address.
  it('finds a guide by its address', () => {
    expect(findGuide('what-it-really-costs')?.audience).toBe('parents');
  });

  // A wrong address must give nothing, so the page can show not found.
  it('finds nothing for an unknown address', () => {
    expect(findGuide('nothing')).toBeUndefined();
  });
});

describe('guidesFor', () => {
  // Each list on the page only shows guides written for that reader.
  it('returns only the guides for that reader', () => {
    expect(guidesFor('parents').every((g) => g.audience === 'parents')).toBe(true);
    expect(guidesFor('athletes').every((g) => g.audience === 'athletes')).toBe(true);
  });

  // No guide may be left off both lists.
  it('places every guide in one of the two lists', () => {
    expect(guidesFor('athletes').length + guidesFor('parents').length).toBe(GUIDES.length);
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
