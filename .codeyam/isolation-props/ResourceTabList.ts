import type Component from "../../app/components/home/ResourceTabList";
import type { ComponentProps } from "react";
import { RESOURCE_TABS } from "../../app/components/home/content";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (real landing page content). The render
// sidecar holds the selection, so clicking a tab in a scenario's `interactions` really selects it.
export const scenarios: Record<string, Props> = {
  Default: { tabs: RESOURCE_TABS, selected: "books", onSelect: () => {} },
  "Videos selected": { tabs: RESOURCE_TABS, selected: "videos", onSelect: () => {} },
};

// Callbacks in the scenario props: render the route on the client.
export const clientRoute = true;

// Width is set by the render sidecar's frame, which mirrors the landing page's .wrap container.
export const captureWidth: number | undefined = undefined;
