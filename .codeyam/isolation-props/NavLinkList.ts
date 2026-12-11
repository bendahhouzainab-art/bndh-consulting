import type Component from "../../app/components/home/NavLinkList";
import type { ComponentProps } from "react";
import { NAV_LINKS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (real landing page links).
export const scenarios: Record<string, Props> = {
  // The four in-page links, shown inside the header's inline nav on the navy hero.
  Default: { links: NAV_LINKS },
};

// Width is set by the render sidecar's frame, which mirrors the desktop hero header.
export const captureWidth: number | undefined = undefined;
