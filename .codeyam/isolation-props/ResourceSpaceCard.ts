import type Component from "../../app/components/women/ResourceSpaceCard";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

const space = { title: "Articles", summary: "Simple advice on training, coaches and life in sport." };

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Empty": { space: { ...space, items: [] } },
  "WithLinks": {
    space: {
      ...space,
      items: [
        { title: "Example article", href: "https://example.com/a1" },
        { title: "A much longer example article title that runs over several lines", href: "https://example.com/a2" },
      ],
    },
  },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
