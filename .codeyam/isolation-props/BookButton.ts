import type Component from "../../app/components/home/BookButton";
import type { ComponentProps } from "react";

export type Props = ComponentProps<typeof Component>;

// Faded while the questionnaire is unfinished, full yellow once it is complete.
export const scenarios: Record<string, Props> = {
  Locked: { locked: true },
  Ready: { locked: false },
  // The request is on its way, so a second press does nothing.
  Sending: { locked: false, sending: true },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
