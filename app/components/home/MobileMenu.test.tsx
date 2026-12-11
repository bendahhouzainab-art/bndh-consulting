import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import MobileMenu from './MobileMenu';
import { NAV_LINKS } from './content';

describe('MobileMenu', () => {
  const html = renderToStaticMarkup(<MobileMenu links={NAV_LINKS} />);

  // On first render the menu is closed: the button reports collapsed and offers to open.
  it('starts closed', () => {
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-label="Open menu"');
  });

  // The drop-down panel is hidden until the button is tapped.
  it('hides the panel initially', () => {
    expect(html).toMatch(/<nav[^>]*class="menu-panel"[^>]*hidden=""/);
  });

  // The button points at the panel it controls, for screen readers.
  it('links the button to the panel', () => {
    const controls = html.match(/aria-controls="([^"]+)"/)?.[1];
    expect(controls).toBeTruthy();
    expect(html).toContain(`id="${controls}"`);
  });

  // Every landing-page nav link is listed in the panel.
  it('lists every nav link', () => {
    for (const l of NAV_LINKS) {
      expect(html).toContain(`href="${l.href}"`);
      expect(html).toContain(`>${l.label}</a>`);
    }
  });
});
