---
title: "security -- Let pages load only approved content"
mode: backend
createdAt: "2026-12-31T16:50:31Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Severity: Low. The pages have no Content-Security-Policy, a browser rule listing where a page may load things from. No page renders visitor input as HTML, so this is an extra safety layer with a small gain.

## Key Decisions

- GitHub Pages cannot send custom headers, so the policy goes in a `<meta>` tag.
- Published site only. The local preview needs looser rules to work.
- Drop this plan if it breaks page behaviour or can only work by allowing everything.

## Implementation

1. Read the Content Security Policy guide in `node_modules/next/dist/docs/` first.
2. Add the policy for production builds in `app/layout.tsx`: allow the site itself, `connect-src` for `https://api.web3forms.com`, `object-src 'none'` and `base-uri 'self'`. Take the address from `BOOKING_ENDPOINT` in `app/components/home/sendBooking.ts` so the two cannot drift apart.
3. Next.js writes inline scripts into static pages. Try hashes first; fall back to `'unsafe-inline'` for scripts only if needed, and say so.
4. Do not add `frame-ancestors`: browsers ignore it in a meta tag.
5. Test: the policy is present in production, absent in development, and allows the booking endpoint.
6. Open every page of a static build and check the browser console has no policy errors. Check the phone menu, resource tabs, questionnaire, the booking button in both modes, and the email links.

## Reused existing code

- `app/layout.tsx`, `BOOKING_ENDPOINT`.

## Scenarios to Demonstrate

- No visible change. The Her Way page, the consulting page and the privacy page should look the same.