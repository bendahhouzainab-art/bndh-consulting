import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PrivacyTopic from './PrivacyTopic';

describe('PrivacyTopic', () => {
  // Each paragraph is kept apart and in order, under the topic's heading.
  it('shows the heading and every paragraph in order', () => {
    const html = renderToStaticMarkup(<PrivacyTopic title="Why we ask" paragraphs={['First.', 'Second.']} />);
    expect(html).toBe('<section><h2>Why we ask</h2><p>First.</p><p>Second.</p></section>');
  });

  // A topic with more to read elsewhere ends with a link to it.
  it('ends with the link when there is one', () => {
    const link = { label: 'Read more', href: 'https://example.com/rules' };
    const html = renderToStaticMarkup(<PrivacyTopic title="Visits" paragraphs={['Text.']} link={link} />);
    expect(html).toContain('<p>Text.</p><p><a href="https://example.com/rules">Read more</a></p>');
  });
});
