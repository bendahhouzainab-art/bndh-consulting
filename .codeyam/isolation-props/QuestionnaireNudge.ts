import type Component from "../../app/components/home/QuestionnaireNudge";
import type { ComponentProps } from "react";

export type Props = ComponentProps<typeof Component>;

// The nudge has a single fixed message and no props.
export const scenarios: Record<string, Props> = {
  Default: {},
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
