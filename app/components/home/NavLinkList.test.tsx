import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import NavLinkList from './NavLinkList';
import { NAV_LINKS } from './content';

describe('NavLinkList', () => {
  // One anchor per link, in the given order, with no wrapper element.
  it('renders one anchor per link in order', () => {
    const html = renderToStaticMarkup(<NavLinkList links={NAV_LINKS} />);
    const expected = NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join('');
    expect(html).toBe(expected);
  });

  // An empty list renders nothing.
  it('renders nothing for no links', () => {
    expect(renderToStaticMarkup(<NavLinkList links={[]} />)).toBe('');
  });
});
