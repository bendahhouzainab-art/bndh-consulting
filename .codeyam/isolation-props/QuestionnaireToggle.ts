import type Component from "../../app/components/home/QuestionnaireToggle";
import type { ComponentProps } from "react";

// onToggle is supplied by the render sidecar, which holds the open state.
export type Props = Omit<ComponentProps<typeof Component>, "onToggle" | "toggleRef">;

export const scenarios: Record<string, Props> = {
  Closed: { open: false, complete: false, nudge: false },
  "Clicked Open": { open: false, complete: false, nudge: false },
  Complete: { open: false, complete: true, nudge: false },
  Nudge: { open: true, complete: false, nudge: true },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
