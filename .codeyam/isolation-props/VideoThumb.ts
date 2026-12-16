import type Component from "../../app/components/home/VideoThumb";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// A real running time from the landing page's Educational videos tab.
export const scenarios: Record<string, Props> = { Default: { duration: "12:40" } };

// Width is set by the render sidecar's card frame.
export const captureWidth: number | undefined = undefined;
