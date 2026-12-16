'use client';

import ResourcePanel from './ResourcePanel';
import ResourceTabList from './ResourceTabList';
import SectionHeading from './SectionHeading';
import type { ResourceTab } from './content';
import useResourceTabs from './useResourceTabs';

/** Athletic resources: Books / Articles / Success stories / Educational videos as an ARIA tablist. */
export default function ResourcesSection({ tabs }: { tabs: ResourceTab[] }) {
  const { selected, sectionRef, tabRef, select, onKeyDown } = useResourceTabs(tabs);

  return (
    <section ref={sectionRef} className="resources" id="resources" aria-labelledby="resources-title">
      <SectionHeading
        id="resources-title"
        title="Athletic resources"
        lede="Reading, watching and real stories to prepare for college sport abroad."
      />
      <ResourceTabList
        tabs={tabs}
        selected={selected}
        tabRef={tabRef}
        onSelect={(kind) => select(kind, false)}
        onKeyDown={onKeyDown}
      />
      {tabs.map((t) => (
        <ResourcePanel key={t.kind} tab={t} hidden={t.kind !== selected} />
      ))}
    </section>
  );
}
