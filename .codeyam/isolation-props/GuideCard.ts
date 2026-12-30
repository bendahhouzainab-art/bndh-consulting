import type Component from "../../app/components/women/GuideCard";
import type { ComponentProps } from "react";
import { GUIDES } from "../../app/components/women/guides";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Default": { guide: GUIDES[0] },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
