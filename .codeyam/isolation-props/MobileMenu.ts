import type Component from "../../app/components/home/MobileMenu";
import type { ComponentProps } from "react";
import { NAV_LINKS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (real landing page links).
export const scenarios: Record<string, Props> = {
  Closed: { links: NAV_LINKS },
  // Opened by the scenario's recorded click on the menu button, not by a preset prop.
  Open: { links: NAV_LINKS },
};

// Width is set by the render sidecar's frame, which mirrors a phone-width hero header.
export const captureWidth: number | undefined = undefined;
