---
title: "Her Way women in sport pages"
mode: ui
createdAt: "2026-12-30T23:05:29Z"
step: 11
source: prototype
---

## Summary

"Her Way" is a women in sport section of the BNDH Consulting site at `/women`, linked from a yellow bar on the consulting home page. The code is already in the working tree, uncommitted. This plan covers extraction, tests and scenarios for it.

## What was prototyped

### In this session
- **Name:** `BRAND` changed from "Her Way In" to "Her Way" (`brand.ts`); page titles, email subjects and the logo all read from it.
- **Hero:** the athlete photo was replaced by a large BNDH-style tennis ball with HER / WAY in cut-out paper letters (the `h1`).
- **Motto:** "She made it. So can you." is in Rock Salt marker handwriting. It writes itself on load, then "made it." is underlined and "you." is circled. Animation is off under `prefers-reduced-motion`.
- **Tagline:** "Meet the women who changed sports, from their countries to the world." It is also the meta description.
- **Mini logo:** `Wordmark` is a small version of the ball and letters, used in the women's header and footer and in the consulting home page bar. Letters are 23% of the ball width (30% on the large ball) so the ball and seams show. In the yellow bar it has a navy rim so the ball stays visible.
- **No athlete photos:** story cards are colored paper cards with the name in large type; story pages show the ball with the woman's initials.

### Already in the working tree when this session began
- The `/women` home, `/women/stories/[slug]` and `/women/guides/[slug]` routes, story and guide content, podcast section, consulting band, `content.test.ts`, and the `WomenStrip` bar.

## Files

- Home page: `app/components/home/WomenStrip.tsx`, `app/components/home/LandingPage.tsx`, `app/home.css`
- Routes: `app/women/page.tsx`, `app/women/stories/[slug]/page.tsx`, `app/women/guides/[slug]/page.tsx`
- Styles: `app/women.css` (scoped to `.hwi`), `app/components/women/cutout.css` (ball, letters, mini logo; shared by both sites)
- New components: `TennisBall.tsx`, `Handwritten.tsx`, `CutoutLetters.tsx`, `displayFont.ts` in `app/components/women/`
- Changed components: `CutoutHeadline.tsx`, `Wordmark.tsx`, `WomenHome.tsx`, `WomenShell.tsx`, `StoryCard.tsx`, `StoryPage.tsx`, `brand.ts` in `app/components/women/`
- Font: `app/components/women/fonts/rock-salt-400.woff2` (downloaded from Fontsource)

## Decisions

- "No pictures of athletes" was applied to all women's pages. The user was asked whether to bring photos back on story cards and did not answer; they stay off.
- The user chose the shorter tagline, which no longer names African, Arab and Asian women or women of color. This was pointed out to the user.
- White replaces yellow for letter scraps on the ball, since yellow would disappear.

## Verified

- Viewed in headless Chromium: `/women` at 1280, 900 and 390 wide, `/` at 1280 and 390, and story pages at 1280. No horizontal overflow, page errors or console errors. The 900 width was only checked before the logo changes.
- The full suite (133 tests) and `tsc --noEmit` passed after the last component and logo changes. Only tagline text changed after that; the women's content tests passed after the first tagline rewrite and were not re-run after the final wording.
- Not checked: guide pages in a browser, story pages on a phone, reduced motion, screen readers.

## Remaining work

1. Photo leftovers: `photo`, `alt`, `focus` and `credit` in `stories.ts`, the files in `app/components/women/images/`, and the "credits every photo" test are no longer used by any page. Confirm with the user before deleting them.
2. Extract the initials logic in `StoryPage.tsx` into a tested function (cover "P. V. Sindhu" and "Nawal El Moutawakel").
3. Add tests for `CutoutLetters` color choice and spaces, and for the accessible name of `Wordmark` and `CutoutHeadline`.
4. `cutout.css` uses short global class names (`.k0` to `.k4`, `.tball`, `.wordmark`); consider scoping them. A `ring` class already clashed with Tailwind and was renamed `circled`.
5. Check whether the Rock Salt font license needs a notice in the repo.
6. Check the items listed as not checked above.

## Scenarios

None were registered in this session. Suggested: women's home (desktop and phone), a story page, a guide page, the consulting home page with the Her Way bar, and isolated `Wordmark`, `TennisBall`, `Handwritten` and `StoryCard`.