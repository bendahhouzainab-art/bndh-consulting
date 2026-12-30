import type Component from "../../app/components/women/InitialsBall";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "TwoLetters": { name: "Ons Jabeur" },
  "ThreeLetters": { name: "Nawal El Moutawakel" },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
