import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ResourcePanel from './ResourcePanel';
import type { ResourceItem, ResourceTab } from './content';

const item: ResourceItem = { title: 'Example', meta: 'Source', tag: 'Recruiting', href: 'https://example.com/a' };
const tab = (items: ResourceItem[]): ResourceTab => ({ kind: 'articles', label: 'Articles', icon: 'pencil', items });

describe('ResourcePanel', () => {
  // A tab with nothing in it yet says so instead of rendering a blank area.
  it('shows Coming soon when the tab has no cards', () => {
    const html = renderToStaticMarkup(<ResourcePanel tab={tab([])} hidden={false} />);
    expect(html).toContain('Coming soon');
  });

  // The message goes away as soon as the tab has a card to show.
  it('shows the cards and no message when the tab has cards', () => {
    const html = renderToStaticMarkup(<ResourcePanel tab={tab([item])} hidden={false} />);
    expect(html).toContain('Example');
    expect(html).not.toContain('Coming soon');
  });

  // A card with a link leaves the site open behind it and does not hand the new page a window reference.
  it('opens a linked card in a new tab', () => {
    const html = renderToStaticMarkup(<ResourcePanel tab={tab([item])} hidden={false} />);
    expect(html).toContain('href="https://example.com/a" target="_blank" rel="noopener noreferrer"');
  });
});
