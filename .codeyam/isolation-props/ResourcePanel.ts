import type Component from "../../app/components/home/ResourcePanel";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// One scenario per real tab, so each card style (book, article, story, video) is seen in its grid.
export const scenarios: Record<string, Props> = {
  Books: { tab: RESOURCE_TABS[0], hidden: false },
  Articles: { tab: RESOURCE_TABS[1], hidden: false },
  "Success stories": { tab: RESOURCE_TABS[2], hidden: false },
  Videos: { tab: RESOURCE_TABS[3], hidden: false },
};

// Width is set by the render sidecar's frame, which mirrors the landing page's .wrap container.
export const captureWidth: number | undefined = undefined;
