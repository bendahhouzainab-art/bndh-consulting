---
title: "Give every Her Way story fact a source"
mode: backend
createdAt: "2026-12-31T16:03:05Z"
source: proposed-plan
---

## Root cause
Story facts are written from memory and nothing records where a claim came from, so a wrong 'first' or 'only' claim looks the same as a checked one.

## Evidence
- fnd-8b1090ada522: two headlines (Ons Jabeur, Li Na) were wrong and found only at the final step. Their wording has since been corrected.
- app/components/women/stories.ts:1 defines a story with no source field, and app/components/women/stories.ts:13 lists six stories with none recorded.

## Smallest fix
Add a required list of sources to each story in app/components/women/stories.ts, check every existing claim against them, show them in app/components/women/StoryText.tsx, and add a test in app/components/women/stories.test.ts that every story has at least one.

## Cost of leaving it
A wrong claim about a real athlete can be published under the site's name, and nobody can quickly tell which claims were checked.