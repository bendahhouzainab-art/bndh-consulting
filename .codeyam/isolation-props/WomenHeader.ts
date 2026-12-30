import type Component from "../../app/components/women/WomenHeader";
import type { ComponentProps } from "react";
import { WOMEN_LINKS } from "../../app/components/women/womenNav";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Default": { links: WOMEN_LINKS },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
