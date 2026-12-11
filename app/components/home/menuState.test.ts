import { describe, expect, it } from 'vitest';
import { dismissReason, menuButtonLabel, nextMenuOpen } from './menuState';

describe('dismissReason', () => {
  const inside = { id: 'menu-link' };
  const outside = { id: 'page' };
  const isInside = (t: unknown) => t === inside;

  // Escape is the keyboard way to close the menu.
  it('returns escape for the Escape key', () => {
    expect(dismissReason({ type: 'keydown', key: 'Escape', target: inside }, isInside)).toBe('escape');
  });

  // Other keys such as Tab must not close the menu, so keyboard users can move through the links.
  it('ignores other keys', () => {
    expect(dismissReason({ type: 'keydown', key: 'Tab', target: inside }, isInside)).toBeNull();
    expect(dismissReason({ type: 'keydown', target: inside }, isInside)).toBeNull();
  });

  // A tap anywhere outside the menu closes it.
  it('returns outside for a pointer press outside the menu', () => {
    expect(dismissReason({ type: 'pointerdown', target: outside }, isInside)).toBe('outside');
  });

  // A tap on the button or a link inside the menu is handled by that element, not dismissed here.
  it('ignores a pointer press inside the menu', () => {
    expect(dismissReason({ type: 'pointerdown', target: inside }, isInside)).toBeNull();
  });

  // Unrelated event types never dismiss.
  it('ignores unrelated events', () => {
    expect(dismissReason({ type: 'click', target: outside }, isInside)).toBeNull();
  });
});

describe('nextMenuOpen', () => {
  // The menu starts closed, so a tap on the button opens it.
  it('opens a closed menu on toggle', () => {
    expect(nextMenuOpen(false, 'toggle')).toBe(true);
  });

  // A second tap on the button closes it again.
  it('closes an open menu on toggle', () => {
    expect(nextMenuOpen(true, 'toggle')).toBe(false);
  });

  // Choosing a link scrolls to its section, so the panel must get out of the way.
  it('closes after a link is chosen', () => {
    expect(nextMenuOpen(true, 'link')).toBe(false);
  });

  // Escape dismisses the panel for keyboard users.
  it('closes on Escape', () => {
    expect(nextMenuOpen(true, 'escape')).toBe(false);
  });

  // Tapping anywhere outside the menu dismisses it.
  it('closes on an outside tap', () => {
    expect(nextMenuOpen(true, 'outside')).toBe(false);
  });

  // Dismiss events never open a closed menu.
  it('keeps a closed menu closed on dismiss events', () => {
    expect(nextMenuOpen(false, 'link')).toBe(false);
    expect(nextMenuOpen(false, 'escape')).toBe(false);
    expect(nextMenuOpen(false, 'outside')).toBe(false);
  });
});

describe('menuButtonLabel', () => {
  // A closed menu's button offers to open it.
  it('reads Open menu when closed', () => {
    expect(menuButtonLabel(false)).toBe('Open menu');
  });

  // An open menu's button offers to close it.
  it('reads Close menu when open', () => {
    expect(menuButtonLabel(true)).toBe('Close menu');
  });
});
