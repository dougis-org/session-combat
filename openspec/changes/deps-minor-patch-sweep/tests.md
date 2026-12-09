---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md`. This change declares `skip_specs: true`, so cases map to design decisions instead of spec scenarios. No new test code is expected; the existing suites are the regression net.

## Test Cases

- [x] T1 (task 1, design: Decision 4): baseline `npm ci`, lint, typecheck, unit and integration pass before any bump; dice-box patch applied
- [x] T2 (task 2, design: Decision 1): `npm ls` reports target versions for runtime deps; `radix-ui` remains exact-pinned; `npm run test:unit` and `npm run test:integration` pass (covers `jsonwebtoken` auth and `mongodb` paths)
- [x] T3 (task 3, design: Decision 3): React, react-dom, @types/react, @types/react-dom aligned; `npm run typecheck` passes
- [x] T4 (task 4, design: Decision 2): dev dep targets resolved; pinned packages exact; `npm run lint` passes with new `eslint-plugin-react-hooks` and `typescript-eslint`
- [x] T5 (task 5, design: Decision 5): unit, integration, e2e (`npm run test:e2e` on a free port) and `npm run build` pass after fixes
- [x] T6 (task 6, design: Decision 4): clean `npm ci` shows dice-box patch applied; dice roller e2e/unit tests pass
- [x] T7 (task 7, design: Decision 1): after rebase on `origin/main`, regenerated lockfile has no conflict markers, `npm ci` succeeds, and all gates pass
