import type Component from "../../app/components/home/BookingIntro";
import type { ComponentProps } from "react";
import { BOOKING_POINTS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Real landing-page checklist points.
export const scenarios: Record<string, Props> = {
  Default: { points: BOOKING_POINTS },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
