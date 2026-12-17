import type Component from "../../app/components/home/ResourcePanel";
import type { ComponentProps } from "react";
import { RESOURCE_TABS, type ResourceItem } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// The site's own Articles, Success stories and Videos tabs are empty for now, so these examples
// stand in for them: made-up content that appears only in scenarios, never on the site.
const ARTICLES: ResourceItem[] = [1, 2, 3].map((n) => ({
  title: `Example article ${n}`,
  meta: 'Example source · 6 min read',
  body: 'A short summary of the article.',
  tag: 'Recruiting',
  href: '',
}));

// "Books" and "Coming soon" are the real tabs; "Several cards" shows the grid once a tab fills up.
export const scenarios: Record<string, Props> = {
  Books: { tab: RESOURCE_TABS[0], hidden: false },
  "Coming soon": { tab: RESOURCE_TABS[1], hidden: false },
  "Several cards": { tab: { ...RESOURCE_TABS[1], items: ARTICLES }, hidden: false },
};

// Width is set by the render sidecar's frame, which mirrors the landing page's .wrap container.
export const captureWidth: number | undefined = undefined;
