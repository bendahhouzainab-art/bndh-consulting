import { BOOKING_EMAIL } from '../home/booking';

/** The platform's working name. Change it here and it changes everywhere. */
export const BRAND = 'Her Way';

export const TAGLINE = 'Meet the women who changed sports, from their countries to the world.';

/** Opens the visitor's email app with a ready-made subject. */
export function contactHref(subject: string): string {
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`${BRAND}: ${subject}`)}`;
}
