---
title: "security -- Publish the site with fewer permissions and fixed tool versions"
mode: backend
createdAt: "2026-12-31T16:50:31Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Severity: Low. The publishing workflow uses movable version tags for its four actions, and gives its build job publishing rights that only the deploy job needs. Both are hardening: they matter only if an outside tool were compromised first.

## Key Decisions

- One plan, because both changes are in `.github/workflows/deploy-pages.yml`.
- Pin to full commit SHAs, with the version in a comment so it stays readable.

## Implementation

1. Pin `actions/checkout`, `actions/setup-node`, `actions/upload-pages-artifact` and `actions/deploy-pages` to the full commit SHA of the release in use. Look each SHA up on the action's own repository when building.
2. Keep only `contents: read` in the top-level `permissions`. Give the `deploy` job its own `permissions` with `pages: write` and `id-token: write`.
3. Consider a Dependabot entry for `github-actions`, so the pinned versions still get updates.
4. This can only be proven by a real publish: ask the user before pushing, then check that the workflow succeeds and the live pages load. To undo, revert the commit.

## Reused existing code

- The existing workflow; no new steps.

## Scenarios to Demonstrate

- No visible change.