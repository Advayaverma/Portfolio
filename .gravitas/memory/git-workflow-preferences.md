---
type: user
name: git-workflow-preferences
description: Never push to GitHub automatically; provide push commands only, and avoid conventional commit prefixes like feat: or chore:.
created: 2026-12-16
updated: 2026-12-16
---

- Never push to GitHub without explicit permission; provide the push commands for the user to run manually.
- Do not use conventional commit prefixes (e.g. `feat:`, `fix:`, `chore:`, `docs:`) in commit messages; use plain descriptive messages instead.

**Why:** User preference for manual remote pushes and plain commit messages.
**How to apply:** Whenever git commits or pushes are needed, stage/commit locally only if requested, never run `git push` automatically, and write plain commit messages without prefixes.
