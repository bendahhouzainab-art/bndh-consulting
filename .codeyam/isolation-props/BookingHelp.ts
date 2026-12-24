import type Component from "../../app/components/home/BookingHelp";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

export const scenarios: Record<string, Props> = {
  "Before Sending": { sent: false },
  "After Sending": { sent: true },
  "Direct Sending": { sent: false, direct: true },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
