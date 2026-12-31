import { describe, expect, it, vi } from 'vitest';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BOOKING_EMAIL } from './components/home/booking';
import PrivacyPage from './components/home/PrivacyPage';
import { BRAND, TAGLINE } from './components/women/brand';
import { GUIDES } from './components/women/guides';
import { STORIES } from './components/women/stories';
import ConsultingPage from './consulting/page';
import Home, { metadata } from './page';
import PrivacyRoute from './privacy/page';
import GuideRoute from './women/guides/[slug]/page';
import WomenPage, { metadata as womenMetadata } from './women/page';
import StoryRoute from './women/stories/[slug]/page';

// Fonts are set up by the site build, which does not run here.
vi.mock('next/font/local', () => ({ default: () => ({ variable: 'font' }) }));

const at = (slug: string) => ({ params: Promise.resolve({ slug }) });

/** Every page of the site, by address, as the HTML a visitor gets. */
async function renderSite(): Promise<Map<string, string>> {
  const pages: [string, ReactElement][] = [
    ['/', <Home key="home" />],
    ['/women', <WomenPage key="women" />],
    ['/consulting', <ConsultingPage key="consulting" />],
    ['/privacy', <PrivacyRoute key="privacy" />],
  ];
  for (const { slug } of STORIES) pages.push([`/women/stories/${slug}`, await StoryRoute(at(slug))]);
  for (const { slug } of GUIDES) pages.push([`/women/guides/${slug}`, await GuideRoute(at(slug))]);
  return new Map(pages.map(([address, page]) => [address, renderToStaticMarkup(page)]));
}

describe('Home', () => {
  // Her Way is what the site is about, so it is what visitors see first.
  it('shows Her Way as the first page', () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain('id="stories"');
    expect(html).toContain('id="podcast"');
    expect(html).not.toContain('id="book"');
  });

  // The browser tab and link previews of the first page name Her Way, not the consulting business.
  it('is titled Her Way', () => {
    expect(metadata.title).toContain(BRAND);
    expect(metadata.description).toBe(TAGLINE);
  });
});

describe('earlier Her Way address', () => {
  // Links to /women were already shared, so that address must keep showing the same page.
  it('shows the same page and title as the first page', () => {
    expect(renderToStaticMarkup(<WomenPage />)).toBe(renderToStaticMarkup(<Home />));
    expect(womenMetadata).toEqual(metadata);
  });
});

describe('ConsultingPage', () => {
  // The booking form moved here, and every booking link on the site leads to it.
  it('shows the booking form', () => {
    expect(renderToStaticMarkup(<ConsultingPage />)).toContain('id="book"');
  });

  // The bar at the top is the only way back to Her Way from this page.
  it('links back to Her Way', () => {
    expect(renderToStaticMarkup(<ConsultingPage />)).toMatch(/<a[^>]*class="women-strip"[^>]*href="\/"/);
  });
});

describe('PrivacyPage', () => {
  // Visitors need an address to write to if they want their details corrected or deleted.
  it('offers the contact email', () => {
    const html = renderToStaticMarkup(<PrivacyPage direct={false} />);
    expect(html).toMatch(new RegExp(`<a href="mailto:${BOOKING_EMAIL}\\?[^"]*">${BOOKING_EMAIL}</a>`));
  });

  // When a form service receives the answers, the page names it and links to its own rules.
  it('names the form service when bookings go through it', () => {
    const html = renderToStaticMarkup(<PrivacyPage direct />);
    expect(html).toContain('Web3Forms');
    expect(html).toContain('href="https://web3forms.com/privacy"');
  });
});

describe('links between pages', () => {
  // Moving a page must not leave a link pointing at an address or section that is gone.
  it('all lead to a page and section that exist', async () => {
    const site = await renderSite();
    const broken: string[] = [];
    let checked = 0;
    for (const [address, html] of site) {
      for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
        if (!/^[/#]/.test(href)) continue;
        checked += 1;
        const [path, section] = href.split('#');
        const target = site.get(path || address);
        if (!target || (section && !target.includes(`id="${section}"`))) broken.push(`${address} links to ${href}`);
      }
    }
    expect(checked).toBeGreaterThan(site.size);
    expect(broken).toEqual([]);
  });
});
