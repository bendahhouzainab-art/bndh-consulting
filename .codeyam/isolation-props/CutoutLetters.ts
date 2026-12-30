import type Component from "../../app/components/women/CutoutLetters";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Name": { text: "Her Way", row: 0 },
  "SecondRow": { text: "Her Way", row: 1 },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
