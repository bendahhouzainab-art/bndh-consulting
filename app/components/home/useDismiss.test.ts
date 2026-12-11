import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// No DOM test env in this repo: run the hook's effect synchronously and use a plain
// EventTarget as `document`, so the real listener wiring is exercised by name.
let cleanup: void | (() => void);
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useEffect: (effect: () => void | (() => void)) => {
    cleanup = effect();
  },
}));

const { default: useDismiss } = await import('./useDismiss');

function keydown(key: string) {
  return Object.assign(new Event('keydown'), { key });
}

describe('useDismiss', () => {
  let doc: EventTarget;
  const insideNode = { id: 'menu' };
  const rootRef = { current: { contains: (t: unknown) => t === insideNode } as unknown as HTMLElement };

  beforeEach(() => {
    doc = new EventTarget();
    vi.stubGlobal('document', doc);
    cleanup = undefined;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // While open, pressing Escape anywhere dismisses with reason escape.
  it('dismisses with escape on the Escape key while open', () => {
    const onDismiss = vi.fn();
    useDismiss(true, rootRef, onDismiss);
    doc.dispatchEvent(keydown('Escape'));
    expect(onDismiss).toHaveBeenCalledWith('escape');
  });

  // Other keys leave the menu open.
  it('ignores other keys', () => {
    const onDismiss = vi.fn();
    useDismiss(true, rootRef, onDismiss);
    doc.dispatchEvent(keydown('Tab'));
    expect(onDismiss).not.toHaveBeenCalled();
  });

  // A pointer press whose target is outside the menu root dismisses with reason outside.
  it('dismisses with outside on a pointer press outside the menu', () => {
    const onDismiss = vi.fn();
    useDismiss(true, rootRef, onDismiss);
    doc.dispatchEvent(new Event('pointerdown'));
    expect(onDismiss).toHaveBeenCalledWith('outside');
  });

  // Before the menu root mounts, an outside press must not dismiss.
  it('does not dismiss when the root is not mounted', () => {
    const onDismiss = vi.fn();
    useDismiss(true, { current: null }, onDismiss);
    doc.dispatchEvent(new Event('pointerdown'));
    expect(onDismiss).not.toHaveBeenCalled();
  });

  // A closed menu attaches no listeners at all.
  it('listens to nothing while closed', () => {
    const onDismiss = vi.fn();
    useDismiss(false, rootRef, onDismiss);
    doc.dispatchEvent(keydown('Escape'));
    doc.dispatchEvent(new Event('pointerdown'));
    expect(onDismiss).not.toHaveBeenCalled();
    expect(cleanup).toBeUndefined();
  });

  // Closing or unmounting removes both listeners, so later events are ignored.
  it('removes its listeners on cleanup', () => {
    const onDismiss = vi.fn();
    useDismiss(true, rootRef, onDismiss);
    expect(typeof cleanup).toBe('function');
    (cleanup as () => void)();
    doc.dispatchEvent(keydown('Escape'));
    doc.dispatchEvent(new Event('pointerdown'));
    expect(onDismiss).not.toHaveBeenCalled();
  });
});
