import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ResourceTab } from './content';

// No DOM test env in this repo: run hooks synchronously with tiny stand-ins for React state,
// refs and effects, and a plain EventTarget as `window`, so the real wiring is exercised.
let cleanup: void | (() => void);
let state: unknown;
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useState: (initial: unknown) => {
    if (state === undefined) state = initial;
    return [state, (v: unknown) => (state = v)];
  },
  useRef: (initial: unknown) => ({ current: initial }),
  useCallback: (fn: unknown) => fn,
  useEffect: (effect: () => void | (() => void)) => {
    cleanup = effect();
  },
}));

const { default: useResourceTabs } = await import('./useResourceTabs');

const TABS: ResourceTab[] = [
  { kind: 'books', label: 'Books', icon: 'book', items: [] },
  { kind: 'articles', label: 'Articles', icon: 'pencil', items: [] },
  { kind: 'videos', label: 'Videos', icon: 'video', items: [] },
];

function fakeButton() {
  return { focus: vi.fn(), scrollIntoView: vi.fn() } as unknown as HTMLButtonElement;
}

function keyEvent(key: string) {
  return { key, preventDefault: vi.fn() } as unknown as Parameters<ReturnType<typeof useResourceTabs>['onKeyDown']>[0];
}

describe('useResourceTabs', () => {
  let win: EventTarget & { location: { hash: string }; history: { replaceState: ReturnType<typeof vi.fn> } };

  beforeEach(() => {
    state = undefined;
    cleanup = undefined;
    win = Object.assign(new EventTarget(), { location: { hash: '' }, history: { replaceState: vi.fn() } });
    vi.stubGlobal('window', win);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // With no deep link the first tab is selected.
  it('selects the first tab by default', () => {
    expect(useResourceTabs(TABS).selected).toBe('books');
  });

  // A deep link on load opens that tab and scrolls the section into view.
  it('opens the tab a deep link names on load', () => {
    win.location.hash = '#resources-videos';
    useResourceTabs(TABS);
    expect(state).toBe('videos');
  });

  // Changing the hash later switches tabs too.
  it('follows a hashchange to another tab', () => {
    useResourceTabs(TABS);
    win.location.hash = '#resources-articles';
    win.dispatchEvent(new Event('hashchange'));
    expect(state).toBe('articles');
  });

  // Unrelated anchors leave the selection alone.
  it('ignores a hash that is not a resources link', () => {
    win.location.hash = '#mentoring';
    useResourceTabs(TABS);
    expect(state).toBe('books');
  });

  // After cleanup the hashchange listener is gone.
  it('stops listening for hashchange on cleanup', () => {
    useResourceTabs(TABS);
    if (typeof cleanup === 'function') cleanup();
    win.location.hash = '#resources-videos';
    win.dispatchEvent(new Event('hashchange'));
    expect(state).toBe('books');
  });

  // Picking a tab selects it and records the deep link without adding history.
  it('selects a tab and writes its hash', () => {
    const { select } = useResourceTabs(TABS);
    select('articles', false);
    expect(state).toBe('articles');
    expect(win.history.replaceState).toHaveBeenCalledWith(null, '', '#resources-articles');
  });

  // Keyboard selection moves focus to the newly selected tab.
  it('focuses the tab only when asked', () => {
    const tabs = useResourceTabs(TABS);
    const button = fakeButton();
    tabs.tabRef('videos')(button);
    tabs.select('videos', false);
    expect(button.focus).not.toHaveBeenCalled();
    tabs.select('videos', true);
    expect(button.focus).toHaveBeenCalled();
    expect(button.scrollIntoView).toHaveBeenCalled();
  });

  // ArrowLeft from the first tab wraps to the last and prevents page scrolling.
  it('moves with arrow keys and wraps', () => {
    const { onKeyDown } = useResourceTabs(TABS);
    const e = keyEvent('ArrowLeft');
    onKeyDown(e);
    expect(state).toBe('videos');
    expect(e.preventDefault).toHaveBeenCalled();
  });

  // Keys that do not navigate tabs keep their default behaviour.
  it('ignores non-navigation keys', () => {
    const { onKeyDown } = useResourceTabs(TABS);
    const e = keyEvent('Enter');
    onKeyDown(e);
    expect(state).toBe('books');
    expect(e.preventDefault).not.toHaveBeenCalled();
  });
});
