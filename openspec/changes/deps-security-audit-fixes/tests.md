---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Patched direct versions installed): `npm ls` shows next/plugin 16.5.1, zod >= 4.6.7
- [ ] T2 (task 2, scenario: Audit clean of critical/high): `npm audit --omit=dev` reports 0 critical, 0 high
- [ ] T3 (task 2, scenario: Overrides justified): each `overrides` entry has a recorded parent/reason in the PR description
- [ ] T4 (task 3, scenario: Full suites pass): typecheck, lint, unit and integration suites pass
- [ ] T5 (task 4, scenario: Lockfile installs cleanly): after rebase and regeneration, `npm ci` succeeds and audit remains clean
- [ ] T6 (task 5, scenario: Full suites pass): e2e suite passes on a free port
