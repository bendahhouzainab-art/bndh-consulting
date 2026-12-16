import type Component from "../../app/components/home/ResourceTabButton";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (real landing page content).
export const scenarios: Record<string, Props> = {
  Selected: { tab: RESOURCE_TABS[0], selected: true, onSelect: () => {} },
  Unselected: { tab: RESOURCE_TABS[3], selected: false, onSelect: () => {} },
};

// Callbacks in the scenario props: render the route on the client.
export const clientRoute = true;

// Width is set by the render sidecar's .tabs frame; the button sizes to its label.
export const captureWidth: number | undefined = undefined;
