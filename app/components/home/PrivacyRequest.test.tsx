import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PrivacyRequest from './PrivacyRequest';
import { BOOKING_EMAIL, emailHref } from './booking';

describe('PrivacyRequest', () => {
  // The address is readable on the page, so it also works for visitors without an email app set up.
  it('shows the contact address as an email link', () => {
    const html = renderToStaticMarkup(<PrivacyRequest />);
    expect(html).toContain(`<a href="${emailHref('My personal details')}">${BOOKING_EMAIL}</a>`);
  });
});
