import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { GUIDES } from '../components/women/guides';
import PodcastSection from '../components/women/PodcastSection';
import { STORIES } from '../components/women/stories';
import WomenHome from '../components/women/WomenHome';
import * as guideRoute from './guides/[slug]/page';
import * as storyRoute from './stories/[slug]/page';

// Fonts are set up by the site build, which does not run here.
vi.mock('next/font/local', () => ({ default: () => ({ variable: 'font' }) }));

const at = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe('WomenHome', () => {
  // Every story and guide must be reachable from the main page.
  it('links to every story and guide', () => {
    const html = renderToStaticMarkup(<WomenHome />);
    for (const { slug } of STORIES) expect(html).toContain(`/women/stories/${slug}`);
    for (const { slug } of GUIDES) expect(html).toContain(`/women/guides/${slug}`);
  });

  // One website for both: the platform always leads to the booking form.
  it('links to the consulting booking form', () => {
    expect(renderToStaticMarkup(<WomenHome />)).toContain('href="/consulting#book"');
  });
});

describe('links to the consulting site', () => {
  const consultingLinks = (page: React.ReactElement) =>
    [...renderToStaticMarkup(page).matchAll(/href="(\/consulting[^"]*)"/g)].map(([, href]) => href);

  // Her Way does not advertise the consulting site: the booking button is the only way there.
  it('are only the booking button on the main page', () => {
    expect(consultingLinks(<WomenHome />)).toEqual(['/consulting#book']);
  });

  // The menu and footer are shared, so every guide must be free of the old links too.
  it('are only the booking button on every guide', async () => {
    for (const { slug } of GUIDES) expect(consultingLinks(await guideRoute.default(at(slug)))).toEqual(['/consulting#book']);
  });

  // Story pages have no booking button, so they must not link to consulting at all.
  it('do not appear on any story', async () => {
    for (const { slug } of STORIES) expect(consultingLinks(await storyRoute.default(at(slug)))).toEqual([]);
  });
});

describe('PodcastSection', () => {
  // Before the first episode the page must not pretend there is one.
  it('says coming soon while there are no episodes', () => {
    const html = renderToStaticMarkup(<PodcastSection episodes={[]} />);
    expect(html).toContain('Podcast coming soon');
    expect(html).toContain('Suggest a guest');
  });

  // Adding an episode swaps the message for a list of links.
  it('lists episodes once there are some', () => {
    const html = renderToStaticMarkup(
      <PodcastSection episodes={[{ title: 'First serve', guest: 'A guest', href: 'https://example.com/1' }]} />,
    );
    expect(html).toContain('href="https://example.com/1"');
    expect(html).not.toContain('coming soon');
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

describe('guide route', () => {
  // The published site only has pages listed here, so none may be missing.
  it('publishes one page per guide', () => {
    expect(guideRoute.generateStaticParams()).toEqual(GUIDES.map(({ slug }) => ({ slug })));
  });

  // The browser tab names the guide; an unknown address gets no title.
  it('titles the page with the guide name', async () => {
    expect((await guideRoute.generateMetadata(at(GUIDES[0].slug))).title).toContain(GUIDES[0].title);
    expect(await guideRoute.generateMetadata(at('nothing'))).toEqual({});
  });

  // The page shows every tip, and a wrong address shows not found.
  it('shows every tip or not found', async () => {
    const html = renderToStaticMarkup(await guideRoute.default(at(GUIDES[0].slug)));
    for (const point of GUIDES[0].points) expect(html).toContain(point.title);
    await expect(guideRoute.default(at('nothing'))).rejects.toThrow();
  });
});
