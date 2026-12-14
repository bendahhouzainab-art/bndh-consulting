---
title: "Book a consultation (virtual option) with the sports-abroad expert — booking mechanism decision deferred by the user"
mode: backend
createdAt: "2026-11-06T15:58:09Z"
source: proposed-plan
---

## Summary

Book a consultation (virtual option) with the sports-abroad expert — booking mechanism decision deferred by the user

This was deferred from the project's deliverables in an earlier build cycle. Investigate the current code before planning the implementation.
## Decision

The user decided (2026-12-13): consultations are **video call only**. Booking stays an email request (the existing form opens the visitor's email app); the expert replies to confirm a time and sends the video link.

## Implementation

1. `app/components/home/BookingIntro.tsx` — subtitle: "Meet one-on-one with a sports-abroad expert over a video call." (drop "or in person").
2. `app/components/home/content.ts` — How it works step 1 body: "Send your request and we'll set up a time for a video call." (drop "in-person meeting").
3. `app/components/home/booking.ts` — `buildBookingBody` adds a `Meeting: Video call` line after the contact details.
4. `app/components/home/BookingHelp.tsx` — after sending, say we'll reply to confirm a time and send the video call link.

## Tests

- `booking.test.ts`: email body contains `Meeting: Video call`.
- `content.test.ts`: no step copy mentions "in person"/"in-person".
- Re-capture BookingIntro, BookingHelp and BookingPanel scenarios.
