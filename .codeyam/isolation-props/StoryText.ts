import type Component from "../../app/components/women/StoryText";
import type { ComponentProps } from "react";
import { STORIES } from "../../app/components/women/stories";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Default": { story: STORIES[1], next: STORIES[2] },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
