import type Component from "../../app/components/home/VideoThumb";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// An example running time; the site has no videos yet.
export const scenarios: Record<string, Props> = { Default: { duration: "12:40" } };

// Width is set by the render sidecar's card frame.
export const captureWidth: number | undefined = undefined;
