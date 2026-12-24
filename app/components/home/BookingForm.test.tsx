import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import BookingForm from './BookingForm';
import { emptyBookingRequest } from './booking';
import type { SendStatus } from './useBookingSubmit';

const form = { ...emptyBookingRequest(), fullName: 'Amina', email: 'amina@example.com' };

function render(status: SendStatus, complete = true) {
  const gate = { open: false, setOpen: () => {}, nudge: false, complete, toggleRef: createRef<HTMLButtonElement>() };
  return renderToStaticMarkup(
    <BookingForm form={form} onField={() => {}} gate={gate} status={status} onSubmit={() => {}} />,
  );
}

describe('BookingForm', () => {
  // Before anything is sent there is no failure notice and the button is ready.
  it('shows a ready button and no failure notice when idle', () => {
    const html = render('idle');
    expect(html).not.toContain('role="alert"');
    expect(html).toContain('aria-disabled="false"');
  });

  // The button is marked inactive while the request is on its way.
  it('marks the button inactive while sending', () => {
    expect(render('sending')).toContain('aria-disabled="true"');
  });

  // The button is also marked inactive until the questionnaire is finished.
  it('marks the button inactive while the questionnaire is unfinished', () => {
    expect(render('idle', false)).toContain('aria-disabled="true"');
  });

  // After a failure the notice appears, the answers stay, and the button can be pressed again.
  it('keeps the answers and allows a retry after a failure', () => {
    const html = render('failed');
    expect(html).toContain('role="alert"');
    expect(html).toContain('value="amina@example.com"');
    expect(html).toContain('aria-disabled="false"');
  });

  // The spam trap is present for bots but skipped by keyboards and screen readers.
  it('hides the spam trap from people', () => {
    const trap = render('idle').match(/<input[^>]*name="botcheck"[^>]*>/)?.[0];
    expect(trap).toContain('tabindex="-1"');
    expect(trap).toContain('aria-hidden="true"');
  });
});
