import { beforeEach, describe, expect, it, vi } from 'vitest';

// No DOM test env in this repo: hand the hook a fake element and capture its effect.
const element = { focus: vi.fn(), scrollIntoView: vi.fn() };
let current: typeof element | null = element;
const effects: { run: () => void; deps: unknown }[] = [];
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useRef: () => ({ current }),
  useEffect: (run: () => void, deps: unknown) => {
    effects.push({ run, deps });
  },
}));

const { default: useRevealOnMount } = await import('./useRevealOnMount');

describe('useRevealOnMount', () => {
  beforeEach(() => {
    current = element;
    effects.length = 0;
    element.focus.mockClear();
    element.scrollIntoView.mockClear();
  });

  // The element is focused for screen readers and centred for everyone else.
  it('focuses and centres the element', () => {
    const ref = useRevealOnMount();
    expect(ref.current).toBe(element);
    effects[0].run();
    expect(element.focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(element.scrollIntoView).toHaveBeenCalledWith({ block: 'center' });
  });

  // It runs once, so later re-renders never pull the page back.
  it('runs only on mount', () => {
    useRevealOnMount();
    expect(effects).toHaveLength(1);
    expect(effects[0].deps).toEqual([]);
  });

  // A ref that was never attached is ignored.
  it('does nothing without an element', () => {
    current = null;
    useRevealOnMount();
    expect(() => effects[0].run()).not.toThrow();
  });
});
