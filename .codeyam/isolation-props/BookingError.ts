import type Component from "../../app/components/home/BookingError";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

export const scenarios: Record<string, Props> = {
  Default: { mailto: "mailto:hello@example.com?subject=Consultation%20request" },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
