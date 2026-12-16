---
title: "Athletic Resources section on the website"
mode: ui
createdAt: "2026-12-14T01:14:07Z"
source: manual
---

## Summary

Bring the **Athletic resources** section from the Design 6 mockup (`.codeyam/design/project_mockups/06-offcatalog-mockup.html`) onto the real home page, between Athlete mentoring and How it works.

## What the visitor gets

- A heading "Athletic resources" with a short intro line.
- Four tabs: **Books**, **Articles**, **Success stories**, **Educational videos**. Click a tab, or use the arrow keys / Home / End, to switch. Screen readers announce them as tabs.
- Deep links: `#resources-books`, `#resources-articles`, `#resources-stories`, `#resources-videos` open the page on that tab. On phones the selected tab scrolls into view in the tab row.
- Cards match the mockup: books and articles show a title, meta line, description and tag; stories show an avatar, name, journey and quote; videos show a thumbnail with duration.
- **Each card opens its link in a new tab.** A card without a real link yet renders as plain information, with no dead link.
- A **Resources** link is added to the top menu on desktop and phone.

## Content

A fixed list in the page content file, copied from the mockup. Real links are left empty until the user supplies them. There are no database changes.

## Files

- `app/components/home/content.ts`: resource types and data; `#resources` nav link and section id.
- `app/components/home/icons.tsx`: book, pencil and video icons.
- New `ResourcesSection` (+ small card component) under `app/components/home/`.
- `app/components/home/LandingPage.tsx`: render the section.
- `app/home.css`: section, tab and card styles from the mockup.

## Scenarios

The content is static, so the database stays empty. The scenarios are: the Books tab selected by default, each other tab opened via its deep link, the phone layout, and a card with no link yet.