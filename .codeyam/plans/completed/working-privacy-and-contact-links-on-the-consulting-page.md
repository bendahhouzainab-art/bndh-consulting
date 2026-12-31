---
title: "Working Privacy and Contact links on the consulting page"
mode: ui
createdAt: "2026-12-31T16:11:39Z"
source: manual
---

## Summary

The Privacy and Contact links at the bottom of the consulting page have no destination (`app/components/home/SiteFooter.tsx` uses `href="#"`). The booking form on the same page collects personal details, so visitors need a way to reach the owner and to read how their details are used.

The user chose this work on 2026-12-31, and was told they will see everything before it goes live. Publishing needs a separate yes.

## What to build

1. **Contact** opens the visitor's email app, addressed to the booking inbox (`BOOKING_EMAIL` in `app/components/home/booking.ts`) with a ready-made subject.
2. **Privacy** opens a new page at `/privacy`, in the look of the consulting page, with a link back to it.
3. The page is short and in plain language. It says only what the code really does:
   - what the booking form asks for: contact details, country, and the athlete questionnaire (sport, level, school, grades, goals, budget, questions);
   - why: to prepare and arrange the consultation;
   - how it travels: `app/components/home/sendBooking.ts` sends it through Web3Forms, which emails it to the owner; without a key, the visitor's own email app is used;
   - the site itself has no database of bookings, no analytics and sets no cookies of its own (re-check while building);
   - GitHub hosts the site and logs visitors' IP addresses for security (docs.github.com, "What is GitHub Pages");
   - how to ask to see or delete details: email the owner;
   - many athletes are under 18, so a parent or guardian should fill in the form or agree first.

## Care needed

- Do not claim that Web3Forms stores nothing. Its FAQ says so, but its data processing agreement mentions retention. Say it handles the message under its own privacy policy, and link to that.
- Do not invent promises for the owner, such as a deletion deadline or never sharing details. Ask the user to confirm any statement about what they do with the emails.
- Tell the user this is not legal advice.

## Tests

- The footer's Contact link is an email link to the booking inbox, and its Privacy link leads to `/privacy`. No footer link is `#`.
- Add `/privacy` to the pages checked by the link test in `app/page.test.tsx`.
- The privacy page names the form service and offers the contact email.

## Scenarios

- The privacy page on desktop and phone.
- The consulting page footer with working links.

## Out of scope

- No scholarship chart, no language switcher, and no change to the Her Way pages.