---
title: "Booking gets its own Her Way page and the BNDH page goes"
mode: ui
createdAt: "2026-12-31T18:22:18Z"
source: manual
---

## Summary

The user asked to remove the consulting button and the BNDH page, and keep only a "Book a consultation" button on the Her Way page. That button should lead to booking with BNDH Consulting by email, with visitors filling in all the required information. The booking form lives on the BNDH page today, so it moves to its own Her Way page at `/book`, and then the BNDH page is removed.

## Key Decisions

- The form gets its own page at `/book`, not a place on the main page. It has about 20 questions, which would bury the stories. The existing test that keeps the form off the first page still holds.
- The form, its questions and its checks stay as they are. Every contact field except State is required, and booking stays locked until the required athlete questions are answered. State, recent results and TOEFL / SAT scores stay optional.
- Requests still arrive by email at the same inbox. With a Web3Forms key the page sends the email itself. Without one it opens the visitor's email app with every answer filled in.
- The privacy page stays, because the form collects personal details, often about minors. It takes the Her Way look and is linked from the booking page.
- `/consulting` stops existing and shows "not found". There is no redirect, because the user asked for the page to be removed.
- The name BNDH Consulting still appears beside the button, on the booking page, in the email and on the privacy page, so visitors know who they are booking with.
- This goes further than "Her Way keeps only the Book a consultation button", which another session is building. That plan keeps the consulting page online because the form is on it. Its menu and footer changes are still right.

## Implementation

Start after "Her Way keeps only the Book a consultation button" is committed, and work from the files as they are then. If the menu or footer still links to `/consulting`, remove those links from `app/components/women/womenNav.ts` and `app/components/women/WomenFooter.tsx` here.

### 1. The booking page

**New file**: `app/book/page.tsx`

The route, titled "Book a consultation" with the Her Way name.

**New file**: `app/components/women/BookingPage.tsx`

Shows `BookingPanel` inside `WomenShell`, with a link to `/privacy` near the form.

**File**: `app/components/home/BookingIntro.tsx`

Name BNDH Consulting in the subtitle, since the page around the form no longer does. The page needs one main heading, so make the panel title an `h1` or add one above it.

**File**: `app/components/women/ConsultingBand.tsx`

Point the "Book a consultation" button at `/book`.

### 2. The privacy page

**File**: `app/components/home/PrivacyPage.tsx`

Use `WomenShell` in place of `WomenStrip` and `SiteFooter`. The back link leads to `/book` and reads "Back to booking". The privacy text itself stays true and does not change.

### 3. Styles

**New file**: `app/booking.css`

Move only the form, questionnaire, sent, error and privacy rules out of `app/home.css`, restyle them with the Her Way colors and fonts, then delete `app/home.css`. Check for clashes with the broad rules in `app/women.css`: its headings are very large and uppercase, and it has its own `.btn`. Selected answers, focus outlines, errors and the locked button must stay easy to see.

### 4. Remove the BNDH page

Delete `app/consulting/page.tsx`, `app/components/home/LandingPage.tsx`, and everything only that page uses, with the matching tests, glossary entries and saved views:

- Header and hero: `SiteHeader`, `MobileMenu`, `NavLinkList`, `HeroSplit`, `HeroStory`, `PathChooser`, `PathCard`, `LogoMark`, `menuState`, `useDismiss`
- Sections: `SportsSection`, `SportTile`, `AudienceSection`, `AudienceCard`, `MentoringSection`, `MentorOption`, `HowItWorksSection`, `StepCard`, `CtaBand`, `SectionHeading`
- Resources: `ResourcesSection`, `ResourceTabList`, `ResourceTabButton`, `ResourcePanel`, `ResourceCard`, `ResourceHeading`, `ResourceTag`, `ResourceEmpty`, `VideoThumb`, `resourceTabs`, `useResourceTabs`
- Bars: `WomenStrip`, `SiteFooter`

**File**: `app/components/home/content.ts`

Keep `NavLink`, which Her Way uses, and `BOOKING_POINTS`. Remove the rest and trim `app/components/home/content.test.ts` to match. Keep only the icons still in use in `app/components/home/icons.tsx`. Search for remaining uses before each deletion.

### 5. Titles, tests and README

**File**: `app/layout.tsx`

The default title and description still describe the consulting site. Use the Her Way name and tagline, and update `app/layout.test.ts`.

**File**: `app/page.test.tsx`

Swap the `/consulting` page for `/book` in `renderSite`, and replace the `ConsultingPage` tests with: `/book` shows the form, names BNDH Consulting and links to the privacy page, and no page links to `/consulting`.

**File**: `app/women/pages.test.tsx`

Update the booking link test to expect `/book`.

**File**: `README.md`

Replace the consulting page paragraph with the booking page, and drop saved views that no longer exist.

Move the saved views that show the form in use from `/consulting` to `/book`: `home-booking-questionnaire` and `home-booking-gate-nudge`. Point `privacy-page` at the new look.

## Reused existing code

- `BookingPanel` from `app/components/home/BookingPanel.tsx` (glossary entry: `BookingPanel`)
- `BookingForm` from `app/components/home/BookingForm.tsx` (glossary entry: `BookingForm`)
- `buildBookingMailto` from `app/components/home/booking.ts` (glossary entry: `buildBookingMailto`)
- `isQuestionnaireComplete` from `app/components/home/booking.ts` (glossary entry: `isQuestionnaireComplete`)
- `sendBooking` from `app/components/home/sendBooking.ts` (glossary entry: `sendBooking`)
- `PrivacyPage` from `app/components/home/PrivacyPage.tsx` (glossary entry: `PrivacyPage`)
- `WomenShell` from `app/components/women/WomenShell.tsx` (glossary entry: `WomenShell`)

## Scenarios to Demonstrate

- Her Way main page: the "Book a consultation" button is the only way to booking, with no Consulting link in the menu or footer
- Clicking that button opens the booking page, on desktop and phone
- Booking page with an empty form, in Her Way colors
- Booking page with the athlete questions open and partly answered
- Trying to book with athlete answers missing: the questions open and the visitor is told what is needed
- Request sent, and request failed with the answers still in the form
- Privacy page in the Her Way look, linking back to booking