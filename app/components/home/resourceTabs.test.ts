import { describe, expect, it } from 'vitest';
import { RESOURCE_TABS, type ResourceTab } from './content';
import { nextTabIndex, resourceHash, resourceKindFromHash } from './resourceTabs';

const TWO_TABS: ResourceTab[] = [
  { kind: 'books', label: 'Books', icon: 'book', items: [] },
  { kind: 'videos', label: 'Videos', icon: 'video', items: [] },
];

describe('resourceHash', () => {
  // Each kind gets its own resources-prefixed anchor.
  it('builds the deep-link hash for a kind', () => {
    expect(resourceHash('books')).toBe('#resources-books');
    expect(resourceHash('stories')).toBe('#resources-stories');
  });

  // Every real tab round-trips through its hash.
  it('round-trips every site tab through resourceKindFromHash', () => {
    for (const tab of RESOURCE_TABS) {
      expect(resourceKindFromHash(resourceHash(tab.kind), RESOURCE_TABS)).toBe(tab.kind);
    }
  });
});

describe('resourceKindFromHash', () => {
  // A hash naming a known tab returns that tab kind.
  it('returns the kind a resources hash names', () => {
    expect(resourceKindFromHash('#resources-videos', TWO_TABS)).toBe('videos');
  });

  // A kind that exists in the type but not in the given tabs is ignored.
  it('returns null for a kind that is not one of the tabs', () => {
    expect(resourceKindFromHash('#resources-articles', TWO_TABS)).toBeNull();
  });

  // Other section anchors are not resource deep links.
  it('returns null for an unrelated anchor', () => {
    expect(resourceKindFromHash('#mentoring', TWO_TABS)).toBeNull();
    expect(resourceKindFromHash('#resources', TWO_TABS)).toBeNull();
  });

  // No hash at all selects nothing.
  it('returns null for an empty hash', () => {
    expect(resourceKindFromHash('', TWO_TABS)).toBeNull();
  });

  // The prefix alone, with no kind after it, selects nothing.
  it('returns null for the bare prefix', () => {
    expect(resourceKindFromHash('#resources-', TWO_TABS)).toBeNull();
  });
});

describe('nextTabIndex', () => {
  // ArrowRight steps to the next tab.
  it('moves right by one', () => {
    expect(nextTabIndex('ArrowRight', 1, 4)).toBe(2);
  });

  // ArrowRight on the last tab wraps to the first.
  it('wraps right from the last tab to the first', () => {
    expect(nextTabIndex('ArrowRight', 3, 4)).toBe(0);
  });

  // ArrowLeft steps to the previous tab.
  it('moves left by one', () => {
    expect(nextTabIndex('ArrowLeft', 2, 4)).toBe(1);
  });

  // ArrowLeft on the first tab wraps to the last.
  it('wraps left from the first tab to the last', () => {
    expect(nextTabIndex('ArrowLeft', 0, 4)).toBe(3);
  });

  // Home and End jump to the ends of the row.
  it('jumps to the first and last tab on Home and End', () => {
    expect(nextTabIndex('Home', 2, 4)).toBe(0);
    expect(nextTabIndex('End', 1, 4)).toBe(3);
  });

  // Keys that are not tab navigation are left alone.
  it('returns null for other keys', () => {
    expect(nextTabIndex('Enter', 1, 4)).toBeNull();
    expect(nextTabIndex('ArrowDown', 1, 4)).toBeNull();
  });

  // A single tab wraps onto itself.
  it('stays on the only tab in a row of one', () => {
    expect(nextTabIndex('ArrowRight', 0, 1)).toBe(0);
    expect(nextTabIndex('ArrowLeft', 0, 1)).toBe(0);
  });

  // With no tabs there is nowhere to move.
  it('returns null for an empty row', () => {
    expect(nextTabIndex('Home', 0, 0)).toBeNull();
  });
});
