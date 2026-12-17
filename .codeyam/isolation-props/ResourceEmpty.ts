import type Component from "../../app/components/home/ResourceEmpty";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// The message takes no props: every empty tab shows the same text.
export const scenarios: Record<string, Props> = { Default: {} };

// Width is set by the render sidecar's frame, which mirrors the landing page's .wrap container.
export const captureWidth: number | undefined = undefined;
