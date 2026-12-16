import type { Ref } from 'react';
import Icon from './Icon';
import type { ResourceTab } from './content';

/** One tab in the resources tab row; only the selected tab is in the Tab order (roving tabindex). */
export default function ResourceTabButton({
  tab,
  selected,
  buttonRef,
  onSelect,
}: {
  tab: ResourceTab;
  selected: boolean;
  buttonRef?: Ref<HTMLButtonElement>;
  onSelect: () => void;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      role="tab"
      id={`tab-${tab.kind}`}
      aria-controls={`panel-${tab.kind}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
    >
      <Icon name={tab.icon} />
      {tab.label}
    </button>
  );
}
