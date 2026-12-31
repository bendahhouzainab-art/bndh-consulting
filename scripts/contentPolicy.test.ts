import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { BOOKING_ENDPOINT } from '../app/components/home/sendBooking';
import { addContentPolicy, contentPolicy, inlineScriptHashes } from './contentPolicy';

const hashOf = (code: string) => `'sha256-${createHash('sha256').update(code, 'utf8').digest('base64')}'`;

/** The sources one directive allows, or undefined when the policy lacks it. */
function sources(policy: string, directive: string) {
  const entry = policy.split('; ').find((part) => part.startsWith(`${directive} `));
  return entry?.split(' ').slice(1);
}

describe('inlineScriptHashes', () => {
  // A fixed value from the CSP specification, so a mistake in the hashing cannot hide in the test helper.
  it('matches the hash a browser computes', () => {
    expect(inlineScriptHashes("<script>alert('Hello, world.');</script>")).toEqual([
      "'sha256-qznLcsROx4GACP2dm0UCKCzCG+HiZ1guq6ZZDob/Tng='",
    ]);
  });

  // Every inline script needs its own hash or the browser refuses to run it.
  it('hashes every inline script, with or without attributes', () => {
    const html = '<script>one()</script><p>text</p><script id="x">two(\n"é")</script>';
    expect(inlineScriptHashes(html)).toEqual([hashOf('one()'), hashOf('two(\n"é")')]);
  });

  // Files loaded by address are covered by 'self', so a hash for them would be noise.
  it('skips scripts loaded from a file', () => {
    expect(inlineScriptHashes('<script src="/a.js" async=""></script><script async="" src="/b.js"></script>')).toEqual([]);
  });

  // Repeats would only make every page longer.
  it('lists a repeated script once', () => {
    expect(inlineScriptHashes('<script>one()</script><script>one()</script>')).toEqual([hashOf('one()')]);
  });

  // A page without scripts is valid and must not fail the build.
  it('returns nothing for a page without scripts', () => {
    expect(inlineScriptHashes('<p>text</p>')).toEqual([]);
  });
});

describe('contentPolicy', () => {
  // If the booking address were missing, the live form would silently stop sending.
  it('allows the booking service', () => {
    expect(sources(contentPolicy([]), 'connect-src')).toEqual(["'self'", new URL(BOOKING_ENDPOINT).origin]);
  });

  // Allowing any inline script would cancel the protection.
  it('allows only the site and the listed scripts to run', () => {
    expect(sources(contentPolicy(["'sha256-abc'"]), 'script-src')).toEqual(["'self'", "'sha256-abc'"]);
  });

  // These close the remaining ways to load outside content or redirect relative links.
  it('limits everything else to the site itself', () => {
    const policy = contentPolicy([]);
    expect(sources(policy, 'default-src')).toEqual(["'self'"]);
    expect(sources(policy, 'object-src')).toEqual(["'none'"]);
    expect(sources(policy, 'base-uri')).toEqual(["'self'"]);
  });

  // Browsers ignore it in a meta tag and print a console error on every page.
  it('leaves out frame-ancestors', () => {
    expect(contentPolicy([])).not.toContain('frame-ancestors');
  });
});

describe('addContentPolicy', () => {
  // The policy covers only what follows it, so it must come before any script.
  it('puts the policy right after the charset tag', () => {
    const html = '<html><head><meta charSet="utf-8"/><script>one()</script></head></html>';
    const tag = `<meta http-equiv="Content-Security-Policy" content="${contentPolicy([hashOf('one()')])}"/>`;
    expect(addContentPolicy(html)).toBe(`<html><head><meta charSet="utf-8"/>${tag}<script>one()</script></head></html>`);
  });

  // Publishing a page without the policy should stop the build, not pass unnoticed.
  it('refuses a page without a charset tag', () => {
    expect(() => addContentPolicy('<html><head></head></html>')).toThrow('no charset tag');
  });
});
