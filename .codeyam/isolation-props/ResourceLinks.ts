import type Component from "../../app/components/women/ResourceLinks";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "TwoLinks": {
    items: [
      { title: "Example article", href: "https://example.com/a1" },
      { title: "A much longer example article title that runs over several lines", href: "https://example.com/a2" },
    ],
  },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
