import type Component from "../../app/components/home/ResourceCard";
import type { ComponentProps } from "react";
import { RESOURCE_TABS, type ResourceItem } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// The site's own Articles, Success stories and Videos tabs are empty for now, so these examples
// stand in for them: made-up content that appears only in scenarios, never on the site.
const article: ResourceItem = { title: 'Example article', meta: 'Example source · 6 min read', body: 'A short summary of the article.', tag: 'Recruiting', href: '' };
const story: ResourceItem = { title: 'Example athlete', meta: 'Country → College team', avatar: 'tennis', quote: 'A short quote from the athlete.', tag: 'Example story', href: '' };
const video: ResourceItem = { title: 'Example video', meta: 'Example source', duration: '12:40', tag: 'Recruiting', href: '' };

// One scenario per card style. "Book" is the real landing page card, which opens its link in a new tab.
export const scenarios: Record<string, Props> = {
  Book: { item: RESOURCE_TABS[0].items[0] },
  Article: { item: article },
  "Success story": { item: story },
  Video: { item: video },
};

// Width is set by the render sidecar's frame: one column of the desktop 3-column grid.
export const captureWidth: number | undefined = undefined;
