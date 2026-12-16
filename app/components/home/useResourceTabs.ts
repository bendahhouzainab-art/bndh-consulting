import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { ResourceKind, ResourceTab } from './content';
import { nextTabIndex, resourceHash, resourceKindFromHash } from './resourceTabs';

/**
 * Selection state for the Athletic resources tabs. Opens the tab a `#resources-<kind>` deep link names
 * (on load and on hashchange, scrolling the section into view), writes the hash when a tab is picked, and
 * moves between tabs with Arrow / Home / End.
 */
export default function useResourceTabs(tabs: ResourceTab[]) {
  const [selected, setSelected] = useState<ResourceKind>(tabs[0].kind);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Partial<Record<ResourceKind, HTMLButtonElement | null>>>({});

  // Keeps the picked tab visible in the phone layout's horizontally scrolling tab row.
  const revealTab = useCallback((kind: ResourceKind) => {
    tabRefs.current[kind]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const kind = resourceKindFromHash(window.location.hash, tabs);
      if (!kind) return;
      setSelected(kind);
      sectionRef.current?.scrollIntoView({ block: 'start' });
      revealTab(kind);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [tabs, revealTab]);

  const tabRef = (kind: ResourceKind) => (el: HTMLButtonElement | null) => {
    tabRefs.current[kind] = el;
  };

  const select = (kind: ResourceKind, focus: boolean) => {
    setSelected(kind);
    window.history.replaceState(null, '', resourceHash(kind));
    if (focus) tabRefs.current[kind]?.focus();
    revealTab(kind);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const next = nextTabIndex(e.key, tabs.findIndex((t) => t.kind === selected), tabs.length);
    if (next === null) return;
    e.preventDefault();
    select(tabs[next].kind, true);
  };

  return { selected, sectionRef, tabRef, select, onKeyDown };
}
