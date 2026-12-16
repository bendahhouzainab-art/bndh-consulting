import type Component from "../../app/components/home/ResourceTag";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// A real topic label from the landing page resources.
export const scenarios: Record<string, Props> = { Default: { label: "Recruiting" } };

// Width is set by the render sidecar's card frame.
export const captureWidth: number | undefined = undefined;
