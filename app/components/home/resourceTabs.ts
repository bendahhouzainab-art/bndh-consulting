import type { ResourceKind, ResourceTab } from './content';

const HASH_PREFIX = '#resources-';

/** The deep-link hash that opens one resource tab, e.g. `#resources-videos`. */
export function resourceHash(kind: ResourceKind): string {
  return `${HASH_PREFIX}${kind}`;
}

/** The tab a `#resources-<kind>` hash points to, or null when the hash is not a link to one of `tabs`. */
export function resourceKindFromHash(hash: string, tabs: ResourceTab[]): ResourceKind | null {
  if (!hash.startsWith(HASH_PREFIX)) return null;
  const kind = hash.slice(HASH_PREFIX.length);
  return tabs.find((t) => t.kind === kind)?.kind ?? null;
}

/**
 * The tab index a key press moves to in a row of `count` tabs: Arrow keys step and wrap at the ends,
 * Home and End jump to the first and last tab. Null for any other key, or an empty row.
 */
export function nextTabIndex(key: string, index: number, count: number): number | null {
  if (count <= 0) return null;
  const last = count - 1;
  switch (key) {
    case 'ArrowRight':
      return index >= last ? 0 : index + 1;
    case 'ArrowLeft':
      return index <= 0 ? last : index - 1;
    case 'Home':
      return 0;
    case 'End':
      return last;
    default:
      return null;
  }
}
