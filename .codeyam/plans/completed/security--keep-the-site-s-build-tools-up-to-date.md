---
title: "security -- Keep the site's build tools up to date"
mode: backend
createdAt: "2026-12-31T16:50:31Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Severity: Low. `npm audit` lists 14 packages with published advisories. None is on a path a visitor can reach: the public site is static files, and these are build, test and database tools. Updating keeps the build machine safe and the list short enough to notice a real problem.

## Key Decisions

- Compatible updates first, major upgrades after, each as its own commit so one can be undone alone.
- Never use `npm audit fix --force`.
- Keep the database packages: the project's setup and the site build still use them, although the site has no database tables.

## Implementation

1. Run `npm audit fix` (compatible updates only). Check `package-lock.json` still passes the lockfile check.
2. Upgrade Vitest from 3 to 5, following its migration guide. Check `vitest.config.ts` and that the JSON reporter output still reads correctly.
3. Upgrade Prisma, `@prisma/client` and `@prisma/adapter-better-sqlite3` from 7 to 8 together, following the upgrade guide. Check `prisma.config.ts`, `app/lib/prisma.ts` and `prisma/seed.ts`. Run `npm audit` again: some 8.x versions are listed too, so pick one that is clear.
4. After each step run the full test suite, the type check and the static site build (`GITHUB_PAGES=true npm run build`, on a throwaway copy with the preview-only routes removed, as the publishing workflow does).
5. If a major upgrade does not work cleanly, leave it out and note why.

## Reused existing code

- The existing test suite, `scripts/build-app.mjs`, and the steps in `.github/workflows/deploy-pages.yml`.

## Scenarios to Demonstrate

- No visible change. The existing saved views should look the same.