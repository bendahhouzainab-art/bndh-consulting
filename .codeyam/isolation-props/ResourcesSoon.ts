import type Component from "../../app/components/women/ResourcesSoon";
import { RESOURCE_SPACES } from "../../app/components/women/resources";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

const link = (title: string, id: string) => ({ title, href: `https://example.com/${id}` });
const [articles, news, scholarships] = RESOURCE_SPACES;

// Scenario data for this component's isolation route.
export const scenarios: Record<string, Props> = {
  "Empty": { spaces: RESOURCE_SPACES },
  "OneArticle": { spaces: [{ ...articles, items: [link("Example article", "a1")] }, news, scholarships] },
  "Full": {
    spaces: [
      { ...articles, items: [link("Example article", "a1"), link("A much longer example article title that runs over several lines", "a2"), link("Third example article", "a3")] },
      { ...news, items: [link("Example news story", "n1"), link("Second example news story", "n2")] },
      { ...scholarships, items: [link("Example scholarship", "s1")] },
    ],
  },
};

// Width is set by the render sidecar's frame, which mirrors the real container.
export const captureWidth: number | undefined = undefined;
