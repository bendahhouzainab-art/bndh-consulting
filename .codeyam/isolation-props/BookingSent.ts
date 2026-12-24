import type Component from "../../app/components/home/BookingSent";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

export const scenarios: Record<string, Props> = {
  Default: { email: "amina@example.com" },
  // One long unbroken address must wrap inside the panel.
  "Long Email": { email: "amina.benali.el-mansouri.tennis2027@students.casablanca-academy.example.com" },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
