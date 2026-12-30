import type Component from "../../app/components/women/PodcastSection";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

const episodes = [{ title: "Example episode", guest: "with an example guest", href: "https://example.com/1" }, { title: "Second example", guest: "with another guest", href: "https://example.com/2" }];

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "ComingSoon": { episodes: [] },
  "WithEpisodes": { episodes },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
