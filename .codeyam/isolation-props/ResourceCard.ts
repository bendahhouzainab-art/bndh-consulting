import type Component from "../../app/components/home/ResourceCard";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

const [books, articles, stories, videos] = RESOURCE_TABS;

// Real landing page content, one scenario per card style. "With link" sets an example href
// (the real links are not supplied yet) to show the clickable card that opens in a new tab.
export const scenarios: Record<string, Props> = {
  Book: { item: books.items[0] },
  Article: { item: articles.items[0] },
  "Success story": { item: stories.items[0] },
  Video: { item: videos.items[0] },
  "With link": { item: { ...articles.items[2], href: "https://example.com/first-email-to-a-coach" } },
};

// Width is set by the render sidecar's frame: one column of the desktop 3-column grid.
export const captureWidth: number | undefined = undefined;
