---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: the "failing test" here is the verification command failing on TS 6 before the fix. No spec deltas (`skip_specs`); cases map to tasks and proposal scope.

## Test Cases

- [ ] T1 (task 1, scope: baseline): typecheck, lint and unit tests pass on TS 5.9 before the bump
- [ ] T2 (task 2, scope: bump): `npm ls typescript` reports 6.0.x (<6.1.0) with no ERESOLVE/invalid peer for typescript-eslint, ts-jest
- [ ] T3 (task 3, scope: tsc): `npm run typecheck` exits 0 with no new `@ts-ignore`/`ignoreDeprecations`
- [ ] T4 (task 4, scope: ts-jest): `npm run test:unit` and `npm run test:ci` pass with unchanged test count
- [ ] T5 (task 5, scope: lint): `npm run lint` exits 0
- [ ] T6 (task 6, scope: Next): `npm run build` succeeds on Next 16.x with TS 6
- [ ] T7 (task 7, scope: lockfile): after rebase, `package-lock.json` regenerated (not hand-merged) and `npm ci` succeeds
