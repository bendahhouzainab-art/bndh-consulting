import { createHash } from 'node:crypto';
import { BOOKING_ENDPOINT } from '../app/components/home/sendBooking';

const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi;
const CHARSET_TAG = /<meta charset="[^"]*"\s*\/?>/i;

/** The CSP hash of every inline script in a page, without repeats. */
export function inlineScriptHashes(html: string): string[] {
  const hashes = [...html.matchAll(INLINE_SCRIPT)].map(
    ([, code]) => `'sha256-${createHash('sha256').update(code, 'utf8').digest('base64')}'`,
  );
  return [...new Set(hashes)];
}

/**
 * The places a published page may load things from. `frame-ancestors` is left
 * out on purpose: browsers ignore it in a meta tag.
 */
export function contentPolicy(scriptHashes: string[]): string {
  return [
    "default-src 'self'",
    ["script-src 'self'", ...scriptHashes].join(' '),
    // Next.js's own "not found" page uses style attributes, which hashes cannot cover.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    `connect-src 'self' ${new URL(BOOKING_ENDPOINT).origin}`,
    "object-src 'none'",
    "base-uri 'self'",
  ].join('; ');
}

/**
 * Adds the policy to a built page. It goes right after the charset tag: a
 * browser applies it only to what follows, and the charset must stay first.
 */
export function addContentPolicy(html: string): string {
  if (!CHARSET_TAG.test(html)) throw new Error('no charset tag to place the content policy after');
  const tag = `<meta http-equiv="Content-Security-Policy" content="${contentPolicy(inlineScriptHashes(html))}"/>`;
  return html.replace(CHARSET_TAG, (charset) => charset + tag);
}
