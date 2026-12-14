import type Component from "../../app/components/home/QuestionnaireTag";
import type { ComponentProps } from "react";

export type Props = ComponentProps<typeof Component>;

// The pill reads "Required" until every required answer is in, then "Complete ✓".
export const scenarios: Record<string, Props> = {
  Required: { complete: false },
  Complete: { complete: true },
};

// The render sidecar reproduces the booking-panel frame the pill is styled under.
export const captureWidth: number | undefined = undefined;
