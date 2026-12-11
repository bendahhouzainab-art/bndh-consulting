---
title: "Pre-meeting questionnaire so the expert knows about the athlete before the meeting"
mode: ui
createdAt: "2026-12-11T15:51:26Z"
source: proposed-plan
---

## Summary

Pre-meeting questionnaire so the expert knows about the athlete before the meeting

Why it was left open: Design-mockup-only cycle (simpler booking panel in design 6); no app code built yet. Not yet planned.

This was left undone by an earlier build cycle. Investigate the current code before planning the implementation.

## Decisions (user, 2026-12-11)

- **Placement:** inside the existing booking form, under the current fields. One submit sends everything.
- **Required:** booking only goes through once the questionnaire is answered.
- **Topics:** sport and level; school and grades; goals; budget and questions; plus a short,
  concise mentoring question: long-term mentoring wanted, and how long they expect to work with
  a mentor until they reach their goals and after.

## Implementation

- `app/components/home/booking.ts`: extend `BookingRequest` with the questionnaire fields and add an
  "About the athlete" block to `buildBookingBody`, so the answers land in the same email the expert receives.
- `app/components/home/BookingPanel.tsx`: add a "Before we meet" section to the form, using the
  existing input / radio-pill (`.choice`) patterns:
  - Sport and level: main sport, years playing, current level or ranking, recent results
  - School and grades: current school year, graduation year, grades (GPA), English test scores (TOEFL/SAT)
  - Goal: College scholarship / Pro tennis academy / Not sure yet (pills) + target start (e.g. "Fall 2027")
  - Mentoring: long-term mentoring? Yes / No / Maybe, and expected length: Until I reach my goal /
    Until my goal and beyond / Not sure (pills)
  - Budget: rough yearly budget (pills: Under $10k / $10–30k / $30k+ / Not sure)
  - Free text: "What do you most want to ask?"
  - Required via native `required`; the browser blocks submit and points at the first missing answer.
  Free-text and grade/score fields that not every athlete has (test scores, recent results) are optional.
- `app/home.css`: section heading/divider and 3–4 column pill grids, which collapse cleanly on phones.

## Scenarios

- BookingPanel Default (empty form, the day-one state) and Filled Form (all answers filled).
- A "missing answers" state showing the browser blocking an incomplete booking.
- Home landing page on Mobile, to check that the longer form still reads well on a phone.

## Risk

- Long free-text answers make the email link long; very long `mailto:` links can be truncated by some
  email apps. Keep the free-text box short (max ~500 characters).