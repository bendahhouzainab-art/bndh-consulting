import ResourceCard from './ResourceCard';
import type { ResourceTab } from './content';

/** The card grid for one resource tab; hidden unless that tab is selected. */
export default function ResourcePanel({ tab, hidden }: { tab: ResourceTab; hidden: boolean }) {
  return (
    <div
      className="res-grid"
      id={`panel-${tab.kind}`}
      role="tabpanel"
      aria-labelledby={`tab-${tab.kind}`}
      hidden={hidden}
    >
      {tab.items.map((item) => (
        <ResourceCard key={item.title} item={item} />
      ))}
    </div>
  );
}
