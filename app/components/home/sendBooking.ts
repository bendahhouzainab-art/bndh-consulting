import { bookingSubject, buildBookingBody, type BookingRequest } from './booking';

export const BOOKING_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * The Web3Forms access key that routes requests to the booking inbox. It is
 * public by design (every visitor's browser sends it), so it is not a secret.
 * While blank, booking falls back to opening the visitor's email app.
 */
export const BOOKING_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

const SEND_TIMEOUT_MS = 20_000;

/** The JSON sent to the form service; `email` becomes the reply-to address. */
export function buildBookingPayload(req: BookingRequest, accessKey: string, botcheck = false) {
  return {
    access_key: accessKey,
    subject: bookingSubject(req),
    from_name: 'BNDH Consulting website',
    name: req.fullName,
    email: req.email,
    message: buildBookingBody(req),
    botcheck,
  };
}

/** Sends a booking request. True only when the service confirms it accepted it. */
export async function sendBooking(req: BookingRequest, accessKey: string, botcheck = false): Promise<boolean> {
  try {
    const response = await fetch(BOOKING_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildBookingPayload(req, accessKey, botcheck)),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true;
  } catch {
    // Offline, blocked, timed out or an unreadable reply: treat it as not sent.
    return false;
  }
}
