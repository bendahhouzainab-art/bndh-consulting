---
title: "Required Get to Know the Athlete questionnaire"
mode: ui
createdAt: "2026-12-14T00:31:57Z"
step: 11
source: prototype
---

# Required "Get to Know the Athlete" questionnaire

Prototyped in chat; the working tree already contains the built code. Deconstruct, test and refresh scenarios over it.

## What changed

### Questionnaire folds into one button (`app/components/home/QuestionnaireSection.tsx`)
- The former "Before we meet" section is now collapsed behind a single outlined toggle button placed directly above the **Book a consultation** button.
- Title: **Get to Know the Athlete**, with a small pill tag: **Required** (navy) while incomplete, **Complete ✓** (yellow) once done.
- Subtitle: "Share your ambitions and goals so your consultant can tailor the session to your needs."
- `+` / `−` icon; `aria-expanded` / `aria-controls`; the question body is a `role="group"` labelled by the title.
- Component can be self-managed (`defaultOpen`) or controlled (`open`, `onToggle`), plus `complete`, `nudge`, `toggleRef` props.
- When `nudge` is set and incomplete, shows an alert: "Please complete “Get to Know the Athlete” before booking your consultation."

### Booking is blocked until the questionnaire is complete (`app/components/home/BookingPanel.tsx`, `booking.ts`)
- New `REQUIRED_QUESTIONNAIRE_FIELDS` and `isQuestionnaireComplete(req)` in `booking.ts` (all non-optional questionnaire answers: sport, yearsPlaying, currentLevel, schoolYear, graduationYear, grades, goal, timeline, mentorLength, budget, questions; whitespace-only counts as empty).
- BookingPanel lifts the open state. On submit while incomplete it does NOT open the mailto: it opens the questionnaire, sets the nudge, scrolls the toggle into view and focuses it.
- When the questionnaire is open, the native `required` inputs block submit and point to the first empty field.
- The book button gets `aria-disabled` and a faded `btn-locked` style while incomplete (still clickable so it can redirect).

### Mentoring question reworded (`ContactFields.tsx`, `booking.ts`, `booking.test.ts`)
- "Need mentoring?" → **"Do you currently have a mentor?"** (Yes / No unchanged).
- Email body line `Need mentoring:` → `Currently has a mentor:`; existing tests updated and passing.

### Styles (`app/home.css`)
- Replaced the old `.questionnaire h3` / `.q-sub` rules with `.q-toggle*`, `.q-tag`, `.q-tag-done`, `.q-toggle-nudge`, `.q-nudge`, `.q-body`, `.book-form .btn-locked`.

## Tests to add
- `isQuestionnaireComplete`: empty form false; fully filled true; optional fields (recentResults, testScores) not required; whitespace-only fails.
- QuestionnaireSection: collapsed by default, toggle reveals questions, Required vs Complete tag, nudge message.
- BookingPanel: submit while incomplete opens questionnaire + shows nudge and does not navigate; submit when complete builds the mailto.

## Scenarios to update
- `questionnairesection-empty`, `questionnairesection-filled`: now collapsed by default — pass `defaultOpen` (or add Open variants) so questions stay visible.
- `bookingpanel-filled-form`, `home-booking-questionnaire`: questionnaire must be opened (interaction) to show answers; filled form should show the Complete tag and active book button.
- Consider new scenarios: BookingPanel collapsed (default), BookingPanel nudge after clicking Book while incomplete.
- Descriptions mentioning "Before we meet" / "Need mentoring" should be reworded.