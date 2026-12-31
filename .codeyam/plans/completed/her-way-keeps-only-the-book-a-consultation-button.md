---
title: "Her Way keeps only the Book a consultation button"
mode: ui
createdAt: "2026-12-31T17:59:32Z"
source: manual
---

## Summary

The user asked: "I want to remove the BNDH Consulting page from the Her Way page, but keep the Book a consultation button on the Her Way page that can lead to booking a one-on-one consultation with BNDH Consulting."

Her Way should no longer advertise or link to the consulting site, except through the "Book a consultation" button.

## Key Decisions

- Remove the "Consulting" link from the top menu and the "BNDH Consulting" link from the footer. Both are shared, so they go from the story and guide pages too.
- Keep the "Book a consultation" button. It still opens the booking form at `/consulting#book`.
- Keep the consulting page itself online, because the booking form is on it. Confirm this reading with the user at plan approval.
- Keep the short sentence beside the button that says who the consultation is with.

## Implementation

1. `app/components/women/womenNav.ts`: remove the `/consulting` entry from `WOMEN_LINKS`.
2. `app/components/women/WomenFooter.tsx`: remove the BNDH Consulting link. Check the footer still looks balanced with only the wordmark.
3. `app/components/women/ConsultingBand.tsx`: keep the button and its link unchanged.
4. Tests in `app/women/pages.test.tsx`: the only link to the consulting site on Her Way, story and guide pages is the booking button. Keep the existing booking link test.
5. Update the saved views that show the menu or footer.

## Reused existing code

- `app/components/women/ConsultingBand.tsx`, `app/components/women/WomenShell.tsx`.

## Scenarios to Demonstrate

- The Her Way main page, a story, an athlete guide and a parent guide, on desktop and phone: no Consulting link in the menu or footer, and the button still there where it is today.