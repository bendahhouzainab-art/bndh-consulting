import type { KeyboardEvent, Ref } from 'react';
import ResourceTabButton from './ResourceTabButton';
import type { ResourceKind, ResourceTab } from './content';

/** The row of resource-type tabs (Books, Articles, …) with arrow-key navigation. */
export default function ResourceTabList({
  tabs,
  selected,
  tabRef,
  onSelect,
  onKeyDown,
}: {
  tabs: ResourceTab[];
  selected: ResourceKind;
  tabRef?: (kind: ResourceKind) => Ref<HTMLButtonElement>;
  onSelect: (kind: ResourceKind) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
}) {
  return (
    <div className="tabs" role="tablist" aria-label="Resource type" onKeyDown={onKeyDown}>
      {tabs.map((t) => (
        <ResourceTabButton
          key={t.kind}
          tab={t}
          selected={t.kind === selected}
          buttonRef={tabRef?.(t.kind)}
          onSelect={() => onSelect(t.kind)}
        />
      ))}
    </div>
  );
}
