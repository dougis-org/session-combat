---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. For dependency bumps the "failing test" is the existing gate run against the new version.

## Test Cases

- [ ] T1 (tasks 1-2, scenario: Matchers work at runtime): `npm run test:unit` passes with jest-dom 8; a component test using `toBeInTheDocument()` succeeds
- [ ] T2 (tasks 1-2, scenario: Typings compile): `npm run typecheck` exits 0 with jest-dom 8 matcher typings
- [ ] T3 (task 3, scenario: Alias import resolves): `npm run lint` reports no unresolved-import error for `@/` alias imports with resolver 4.4.6
- [ ] T4 (task 3, scenario: Unresolvable import is still flagged): scratch file with a bogus import is reported (or, if no rule can, lint output equals baseline); scratch file not committed
- [ ] T5 (task 4, scenario: Globals load): `eslint.config.mjs` loads with `globals` 17; `globals.browser`/`globals.node` defined; no new `no-undef` versus baseline
- [ ] T6 (task 5, scenarios: all): after rebase and lockfile regeneration, `npm ci`, lint, typecheck and unit tests all pass
