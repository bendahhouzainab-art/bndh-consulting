import type Component from "../../app/components/women/GuideList";
import type { ComponentProps } from "react";
import { GUIDES } from "../../app/components/women/guides";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Athletes": { id: "athletes", title: "For athletes", guides: GUIDES.filter((g) => g.audience === "athletes") },
  "Parents": { id: "parents", title: "For parents", guides: GUIDES.filter((g) => g.audience === "parents") },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
