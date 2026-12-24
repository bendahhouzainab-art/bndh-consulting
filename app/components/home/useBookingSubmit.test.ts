import type { FormEvent } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildBookingMailto, emptyBookingRequest, type BookingRequest } from './booking';

// No DOM test env in this repo: replace useState / useRef with plain recorders so the
// hook's real submit logic runs and every status change is observable.
const setStatus = vi.fn();
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useState: (initial: unknown) => [initial, setStatus],
  useRef: (initial: unknown) => ({ current: initial }),
}));

const sendBooking = vi.fn();
vi.mock('./sendBooking', () => ({ sendBooking }));

const { default: useBookingSubmit } = await import('./useBookingSubmit');

const FORM: BookingRequest = { ...emptyBookingRequest(), fullName: 'Amina', email: 'amina@example.com' };
const location = { href: '' };
let trapTicked = false;

function submitEvent() {
  return { preventDefault: vi.fn(), currentTarget: {} } as unknown as FormEvent<HTMLFormElement>;
}

describe('useBookingSubmit', () => {
  beforeEach(() => {
    setStatus.mockReset();
    sendBooking.mockReset();
    location.href = '';
    trapTicked = false;
    vi.stubGlobal('window', { location });
    vi.stubGlobal(
      'FormData',
      class {
        has(name: string) {
          return name === 'botcheck' && trapTicked;
        }
      },
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // The form starts idle, and sends directly only when there is a key to send with.
  it('starts idle and is direct only with an access key', () => {
    expect(useBookingSubmit(FORM, 'key-1', () => true).status).toBe('idle');
    expect(useBookingSubmit(FORM, 'key-1', () => true).direct).toBe(true);
    expect(useBookingSubmit(FORM, '', () => true).direct).toBe(false);
  });

  // An unfinished questionnaire stops the request, and the page never reloads.
  it('sends nothing when the guard refuses', async () => {
    const event = submitEvent();
    await useBookingSubmit(FORM, 'key-1', () => false).onSubmit(event);
    expect(event.preventDefault).toHaveBeenCalled();
    expect(sendBooking).not.toHaveBeenCalled();
    expect(setStatus).not.toHaveBeenCalled();
    expect(location.href).toBe('');
  });

  // Without a key the visitor's email app opens with the answers filled in.
  it('opens the email app when there is no access key', async () => {
    await useBookingSubmit(FORM, '', () => true).onSubmit(submitEvent());
    expect(location.href).toBe(buildBookingMailto(FORM));
    expect(sendBooking).not.toHaveBeenCalled();
    expect(setStatus.mock.calls).toEqual([['sent']]);
  });

  // A delivered request goes through sending to sent.
  it('reports sending then sent when delivered', async () => {
    sendBooking.mockResolvedValue(true);
    await useBookingSubmit(FORM, 'key-1', () => true).onSubmit(submitEvent());
    expect(sendBooking).toHaveBeenCalledWith(FORM, 'key-1', false);
    expect(setStatus.mock.calls).toEqual([['sending'], ['sent']]);
    expect(location.href).toBe('');
  });

  // A request that was not delivered is reported as failed, and can be tried again.
  it('reports failure and allows a retry', async () => {
    sendBooking.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const { onSubmit } = useBookingSubmit(FORM, 'key-1', () => true);
    await onSubmit(submitEvent());
    expect(setStatus).toHaveBeenLastCalledWith('failed');
    await onSubmit(submitEvent());
    expect(sendBooking).toHaveBeenCalledTimes(2);
    expect(setStatus).toHaveBeenLastCalledWith('sent');
  });

  // Pressing the button again while sending must not send the request twice.
  it('ignores a second press while sending', async () => {
    let deliver: (ok: boolean) => void = () => {};
    sendBooking.mockReturnValue(new Promise<boolean>((resolve) => (deliver = resolve)));
    const { onSubmit } = useBookingSubmit(FORM, 'key-1', () => true);
    const first = onSubmit(submitEvent());
    await onSubmit(submitEvent());
    expect(sendBooking).toHaveBeenCalledTimes(1);
    deliver(true);
    await first;
    expect(setStatus.mock.calls).toEqual([['sending'], ['sent']]);
  });

  // A ticked spam trap is passed on so the service can drop the request.
  it('passes on a ticked spam trap', async () => {
    trapTicked = true;
    sendBooking.mockResolvedValue(true);
    await useBookingSubmit(FORM, 'key-1', () => true).onSubmit(submitEvent());
    expect(sendBooking).toHaveBeenCalledWith(FORM, 'key-1', true);
  });
});
