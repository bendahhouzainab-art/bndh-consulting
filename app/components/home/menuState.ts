/** Things that can happen to the phone menu. */
export type MenuEvent = 'toggle' | 'link' | 'escape' | 'outside';

/** Whether the phone menu is open after `event`, given whether it was open before. */
export function nextMenuOpen(open: boolean, event: MenuEvent): boolean {
  switch (event) {
    case 'toggle':
      return !open;
    case 'link':
    case 'escape':
    case 'outside':
      return false;
  }
}

/** Minimal shape of a document keydown / pointerdown event, so the decision is testable without a DOM. */
export type DismissInput = { type: string; key?: string; target: unknown };

/**
 * Whether a document event should dismiss the open menu: Escape keydown → 'escape',
 * a pointerdown whose target is not inside the menu → 'outside', anything else → null.
 */
export function dismissReason(e: DismissInput, isInside: (target: unknown) => boolean): 'escape' | 'outside' | null {
  if (e.type === 'keydown') return e.key === 'Escape' ? 'escape' : null;
  if (e.type === 'pointerdown') return isInside(e.target) ? null : 'outside';
  return null;
}

/** Accessible label for the menu button: it names the action a tap will take. */
export function menuButtonLabel(open: boolean): string {
  return open ? 'Close menu' : 'Open menu';
}
