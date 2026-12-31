import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PodcastSection from '../components/women/PodcastSection';
import ResourceLinks from '../components/women/ResourceLinks';
import { RESOURCE_SPACES } from '../components/women/resources';
import ResourcesSoon from '../components/women/ResourcesSoon';
import { STORIES } from '../components/women/stories';
import WomenHome from '../components/women/WomenHome';
import * as storyRoute from './stories/[slug]/page';

// Fonts are set up by the site build, which does not run here.
vi.mock('next/font/local', () => ({ default: () => ({ variable: 'font' }) }));

const at = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe('WomenHome', () => {
  // Every story must be reachable from the main page.
  it('links to every story', () => {
    const html = renderToStaticMarkup(<WomenHome />);
    for (const { slug } of STORIES) expect(html).toContain(`/women/stories/${slug}`);
  });

  // One website for both: the platform always leads to the booking form.
  it('links to the consulting booking form', () => {
    expect(renderToStaticMarkup(<WomenHome />)).toContain('href="/consulting#book"');
  });

  // The page shows what is there and never announces what is missing.
  it('never says coming soon', () => {
    expect(renderToStaticMarkup(<WomenHome />)).not.toMatch(/coming\s+soon/i);
  });
});

describe('ResourcesSoon', () => {
  const [articles, ...others] = RESOURCE_SPACES;

  // Visitors find the same three spaces, always in this order.
  it('shows articles, news and scholarships in order', () => {
    const html = renderToStaticMarkup(<ResourcesSoon spaces={RESOURCE_SPACES} />);
    expect([...html.matchAll(/<h3>([^<]*)<\/h3>/g)].map(([, title]) => title)).toEqual(['Articles', 'News', 'Scholarships']);
  });

  // An empty space shows only its title and sentence, not an empty list.
  it('shows no links in empty spaces', () => {
    const empty = RESOURCE_SPACES.map((space) => ({ ...space, items: [] }));
    const html = renderToStaticMarkup(<ResourcesSoon spaces={empty} />);
    for (const { summary } of empty) expect(html).toContain(summary);
    expect(html).not.toContain('res-links');
    expect(html).not.toContain('<a ');
  });

  // Adding one article is one line of data, and only its own space gains a list.
  it('links an added item in its own space', () => {
    const items = [{ title: 'Choosing a coach', href: 'https://example.com/coach' }];
    const spaces = [{ ...articles, items }, ...others.map((space) => ({ ...space, items: [] }))];
    const html = renderToStaticMarkup(<ResourcesSoon spaces={spaces} />);
    expect(html.match(/res-links/g)).toHaveLength(1);
    const link = html.indexOf('<a href="https://example.com/coach">Choosing a coach</a>');
    expect(link).toBeGreaterThan(html.indexOf('<h3>Articles</h3>'));
    expect(link).toBeLessThan(html.indexOf('<h3>News</h3>'));
  });
});

describe('links to the consulting site', () => {
  const consultingLinks = (page: React.ReactElement) =>
    [...renderToStaticMarkup(page).matchAll(/href="(\/consulting[^"]*)"/g)].map(([, href]) => href);

  // Her Way does not advertise the consulting site: the booking button is the only way there.
  it('are only the booking button on the main page', () => {
    expect(consultingLinks(<WomenHome />)).toEqual(['/consulting#book']);
  });

  // Story pages have no booking button, so they must not link to consulting at all.
  it('do not appear on any story', async () => {
    for (const { slug } of STORIES) expect(consultingLinks(await storyRoute.default(at(slug)))).toEqual([]);
  });
});

describe('ResourceLinks', () => {
  // Links appear in the order they were added, each with its own title and address.
  it('links every item in order', () => {
    const html = renderToStaticMarkup(
      <ResourceLinks items={[
        { title: 'Choosing a coach', href: 'https://example.com/coach' },
        { title: 'Eating before a match', href: 'https://example.com/food' },
      ]} />,
    );
    const links = [...html.matchAll(/<a href="([^"]*)">([^<]*)<\/a>/g)].map(([, href, title]) => [title, href]);
    expect(links).toEqual([
      ['Choosing a coach', 'https://example.com/coach'],
      ['Eating before a match', 'https://example.com/food'],
    ]);
  });
});

describe('PodcastSection', () => {
  // Before the first episode the page must not pretend there is one.
  it('offers ways to get in touch while there are no episodes', () => {
    const html = renderToStaticMarkup(<PodcastSection episodes={[]} />);
    expect(html).toContain('Suggest a guest');
    expect(html).not.toContain('class="episodes"');
  });

  // Adding an episode swaps the contact links for a list of episodes.
  it('lists episodes once there are some', () => {
    const html = renderToStaticMarkup(
      <PodcastSection episodes={[{ title: 'First serve', guest: 'A guest', href: 'https://example.com/1' }]} />,
    );
    expect(html).toContain('href="https://example.com/1"');
    expect(html).not.toContain('Suggest a guest');
  });
});

describe('story route', () => {
  // The published site only has pages listed here, so none may be missing.
  it('publishes one page per story', () => {
    expect(storyRoute.generateStaticParams()).toEqual(STORIES.map(({ slug }) => ({ slug })));
  });

  // The browser tab names the woman; an unknown address gets no title.
  it('titles the page with her name', async () => {
    expect((await storyRoute.generateMetadata(at('li-na'))).title).toMatch(/^Li Na/);
    expect(await storyRoute.generateMetadata(at('nobody'))).toEqual({});
  });

  // The page shows her one-sentence achievement, and a wrong address shows not found.
  it('shows the story or not found', async () => {
    expect(renderToStaticMarkup(await storyRoute.default(at('li-na')))).toContain(STORIES.find((s) => s.slug === 'li-na')!.headline);
    await expect(storyRoute.default(at('nobody'))).rejects.toThrow();
  });
});
