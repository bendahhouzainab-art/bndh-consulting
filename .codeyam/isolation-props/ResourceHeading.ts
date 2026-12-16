import type Component from "../../app/components/home/ResourceHeading";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

const book = RESOURCE_TABS[0].items[0];
const story = RESOURCE_TABS[2].items[1];

// Real landing page content: the plain title + meta, and the success-story variant with a sport avatar.
export const scenarios: Record<string, Props> = {
  Default: { title: book.title, meta: book.meta },
  "With avatar": { title: story.title, meta: story.meta, avatar: story.avatar },
};

// Width is set by the render sidecar's card frame.
export const captureWidth: number | undefined = undefined;
