import type Component from "../../app/components/women/GuidePoint";
import type { ComponentProps } from "react";
import { GUIDES } from "../../app/components/women/guides";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Default": GUIDES[0].points[0],
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
