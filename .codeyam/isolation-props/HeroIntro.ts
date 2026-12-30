import type Component from "../../app/components/women/HeroIntro";
import type { ComponentProps } from "react";
import { TAGLINE } from "../../app/components/women/brand";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Default": { tagline: TAGLINE },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
