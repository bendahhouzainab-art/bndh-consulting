import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildBookingBody, emptyBookingRequest, type BookingRequest } from './booking';
import { BOOKING_ENDPOINT, buildBookingPayload, sendBooking } from './sendBooking';

const REQ: BookingRequest = {
  ...emptyBookingRequest(),
  fullName: 'Amina & Co',
  email: 'amina@example.com',
};

const fetchMock = vi.fn();

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

describe('buildBookingPayload', () => {
  // The key routes the request to the inbox and the visitor's email becomes the reply-to.
  it('carries the access key and the visitor contact details', () => {
    const payload = buildBookingPayload(REQ, 'key-1');
    expect(payload.access_key).toBe('key-1');
    expect(payload.name).toBe('Amina & Co');
    expect(payload.email).toBe('amina@example.com');
  });

  // The inbox message reads the same as the one the email app would have sent.
  it('uses the shared subject and message', () => {
    const payload = buildBookingPayload(REQ, 'key-1');
    expect(payload.subject).toBe('Consultation request — Amina & Co');
    expect(payload.message).toBe(buildBookingBody(REQ));
  });

  // The spam flag is off for people and passed through when the trap was ticked.
  it('passes the spam flag through and defaults it to false', () => {
    expect(buildBookingPayload(REQ, 'key-1').botcheck).toBe(false);
    expect(buildBookingPayload(REQ, 'key-1', true).botcheck).toBe(true);
  });
});

describe('sendBooking', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // A confirmed request is reported as sent, and the payload goes to the form service as JSON.
  it('posts the payload and returns true when the service accepts it', async () => {
    fetchMock.mockResolvedValue(reply({ success: true }));
    expect(await sendBooking(REQ, 'key-1', true)).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(BOOKING_ENDPOINT);
    expect(init.method).toBe('POST');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(init.body)).toEqual(buildBookingPayload(REQ, 'key-1', true));
  });

  // An OK status alone is not enough: the service must say it accepted the request.
  it('returns false when the reply does not confirm success', async () => {
    fetchMock.mockResolvedValueOnce(reply({ success: false }));
    expect(await sendBooking(REQ, 'key-1')).toBe(false);
    fetchMock.mockResolvedValueOnce(reply(null));
    expect(await sendBooking(REQ, 'key-1')).toBe(false);
  });

  // An error status means not sent, whatever the body claims.
  it('returns false on an error status', async () => {
    fetchMock.mockResolvedValue(reply({ success: true }, 500));
    expect(await sendBooking(REQ, 'key-1')).toBe(false);
  });

  // Being offline or timing out must not throw into the form.
  it('returns false when the network request fails', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    expect(await sendBooking(REQ, 'key-1')).toBe(false);
  });

  // A reply that is not JSON cannot confirm delivery.
  it('returns false when the reply is unreadable', async () => {
    fetchMock.mockResolvedValue(new Response('<html>', { status: 200 }));
    expect(await sendBooking(REQ, 'key-1')).toBe(false);
  });
});
