---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. This change has no spec deltas (`skip_specs: true`, pure dependency upgrade); cases map to tasks and to the proposal's behavior-preservation requirement.

## Test Cases

- [x] T1 (task 1, 2; proposal: no behavior change): `npx tsc --noEmit` passes against mailtrap 6.3.0 types for `lib/email.ts` (`MailtrapClient`, `send` payload)
- [x] T2 (task 2, 6; proposal: peers not required): `npm ci` and `npm run build` succeed with no `nodemailer` installed; lock diff limited to mailtrap
- [x] T3 (task 3): `sendFeedbackEmail` calls `client.send` with `from`, `to`, `reply_to`, `category: "feedback"`, `subject`, `text`
- [x] T4 (task 3): `sendPasswordResetEmail` calls `client.send` with `category: "password-reset"`, escaped HTML href and text body
- [x] T5 (task 3, 5; proposal: env handling unchanged): missing `MAILTRAP_TOKEN` throws a clear error; `MAILTRAP_FROM_EMAIL` fallback warns and uses `noreply@session-combat.app`; `/api/feedback` route tests pass unchanged
- [ ] T6 (task 4): manual non-prod real send of feedback and password-reset emails is delivered with correct `reply_to` and category on mailtrap 6.3.0 — deferred, not run
