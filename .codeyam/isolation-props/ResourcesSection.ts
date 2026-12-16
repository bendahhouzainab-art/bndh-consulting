import type Component from "../../app/components/home/ResourcesSection";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (real landing page content).
// Other tabs are reached by clicking them (scenario `interactions`), as a visitor would.
export const scenarios: Record<string, Props> = { Default: { tabs: RESOURCE_TABS } };

// Width is set by the render sidecar's frame, which mirrors the landing page's .wrap container.
export const captureWidth: number | undefined = undefined;
