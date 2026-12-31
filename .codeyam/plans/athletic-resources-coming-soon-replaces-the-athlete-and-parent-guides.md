---
title: "Athletic resources coming soon replaces the athlete and parent guides"
mode: ui
createdAt: "2026-12-31T18:22:18Z"
source: manual
---

## Summary

The user asked to remove the whole "For parents" and "For athletes" banners from Her Way and put an "Athletic resources coming soon" section in their place, with a space for Articles, News and Scholarships, in the same colors. Visitors will see one section with three labelled spaces, each marked "Coming soon" until something is added to it.

## Key Decisions

- One section replaces both lists. It sits where they are now, between the podcast banner and the "Want to play abroad?" band.
- "Same colors" means the blue and coral lines, navy headings and light background those two lists use today. No new colors.
- The eight guides and their pages under `/women/guides/` go too. The user asked to remove the whole of both lists, and without the lists nothing would link to those pages. The texts stay in git history if they are wanted later.
- Each space holds a list that starts empty, the way the podcast section works with `EPISODES`. Adding one article then needs one line of data, and "Coming soon" disappears from that space by itself.
- No placeholder articles, news or scholarships are invented.
- The top menu swaps "For athletes" and "For parents" for one "Resources" link. The hero's "Find resources" link leads to the new section.
- No scholarship money chart. The user has turned that down before.

## Implementation

Another session is building "Her Way keeps only the Book a consultation button". It edits the menu, the footer and `app/women/pages.test.tsx`. Start this plan after that work is committed, and work from the files as they are then.

### 1. The three spaces

**New file**: `app/components/women/resources.ts`

The spaces in order: Articles, News, Scholarships. Each has a title, one short plain sentence saying what will be there, and an empty list of items with a title and a link.

**New file**: `app/components/women/ResourcesSoon.tsx`

The section, with `id="resources"`. While every space is empty the heading reads "Athletic resources coming soon". Once any space has an item it reads "Athletic resources". A space with items lists them as links, and an empty one shows "Coming soon". Split out a small card component for one space, in keeping with the other Her Way components.

### 2. Put it on the page

**File**: `app/components/women/WomenHome.tsx`

Remove both `GuideList` uses and the coral `Wave` between them. Show the new section before `ConsultingBand`.

**File**: `app/components/women/womenNav.ts`

Replace the two guide links with `/#resources`, labelled "Resources".

**File**: `app/components/women/HeroIntro.tsx`

Point "Find resources" at `#resources`.

### 3. Remove the guides

Delete these, with their glossary entries, saved views and tests:

- `app/women/guides/[slug]/page.tsx`
- `app/components/women/GuideList.tsx`
- `app/components/women/GuideCard.tsx`
- `app/components/women/GuidePage.tsx`
- `app/components/women/GuidePoint.tsx`
- `app/components/women/guides.ts`

### 4. Styles

**File**: `app/women.css`

Change the `.res` grid from four columns to three, keeping one column on phones. Keep the blue line, and use the coral line for the middle space. Remove the `#parents` and `.guide` rules, taking care with rules shared with `.story`.

### 5. Tests and README

**File**: `app/women/pages.test.tsx`

Remove the guide route tests and the guide half of the "links to every story and guide" test. Add tests that the three spaces appear in order, each says "Coming soon" while empty, and adding an item swaps the message for a link.

**File**: `app/components/women/content.test.ts`

Remove the `findGuide` and `guidesFor` tests, and keep the story and contact tests.

**File**: `app/page.test.tsx`

Remove the guide pages from `renderSite`. The "all lead to a page and section that exist" test must stay and pass, because it catches any link still pointing at a removed section.

**File**: `README.md`

Describe the resources section and `resources.ts` in place of the guides.

## Reused existing code

- `PodcastSection` from `app/components/women/PodcastSection.tsx` (glossary entry: `PodcastSection`), the pattern for switching from "coming soon" to a list
- `EpisodeList` from `app/components/women/EpisodeList.tsx` (glossary entry: `EpisodeList`)
- `WomenHome` from `app/components/women/WomenHome.tsx` (glossary entry: `WomenHome`)
- `ResourcesSection` and its cards on the consulting page were considered and not reused. They have different categories and the consulting page's styling, and a separate plan removes them.

## Scenarios to Demonstrate

- Her Way main page on desktop and phone: the new section where the two lists were, with all three spaces saying "Coming soon"
- Resources section with one article added and the other two spaces still empty
- Resources section with several items in every space, including a long title
- Top menu on desktop and phone, with "Resources" in place of the two old links