import type Component from "../../app/components/home/PrivacyTopic";
import type { ComponentProps } from "react";
import { privacySections } from "../../app/components/home/privacy";

type Props = ComponentProps<typeof Component>;

const topic = (title: string): Props => {
  const found = privacySections(false).find((section) => section.title === title);
  if (!found) throw new Error(`No privacy topic called "${title}"`);
  return found;
};

// Scenario data for this component's isolation route: real topics from the page.
export const scenarios: Record<string, Props> = {
  TextOnly: topic("Why we ask"),
  WithLink: topic("When you visit the website"),
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
