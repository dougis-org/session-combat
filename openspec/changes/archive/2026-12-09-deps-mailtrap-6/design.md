## Context

- `lib/email.ts` is the only `mailtrap` consumer: lazy singleton `MailtrapClient({ token })`, `client.send({ from, to, reply_to, category, subject, text|html })` for feedback and password-reset emails.
- Tests mock the `mailtrap` module (`tests/unit/lib/email.test.ts`, `tests/unit/app/api/feedback/route.test.ts`), so unit tests will not detect real API breakage.
- 6.3.0: `engines.node >=22`; optional peers `nodemailer ^9||^10`, `@types/nodemailer`.

## Goals / Non-Goals

- Goals: see proposal. Non-goals: see proposal.

## Decisions

### Decision 1: Minimal bump, no nodemailer peers

- Chosen: bump to `^6.3.0` only; do not install `nodemailer`/`@types/nodemailer`. Alternative: install peers — rejected, unused transport.
- Proposal element addressed: Scope / peer-dependency assumption.
- Requirements and testability: functional — app builds and typechecks with no peer installed; non-functional — no new dependencies. Verified by `npm ci`, `tsc`, build. No spec scenario (skip_specs).

### Decision 2: Changelog-driven code changes

- Chosen: read 5.x and 6.x release notes first; change `lib/email.ts` only where required (client init, `send` field names, types). Alternative: blind bump and rely on tests — rejected because mocks hide API drift.
- Proposal element addressed: Review changelogs; Risks (breaking API).
- Requirements and testability: functional — payload shape unchanged for recipients; typecheck against 6.3.0 types is the primary check; update mocks only if the surface changed.

### Decision 3: Real send verification in non-prod

- Chosen: send one feedback email and one password-reset email via a non-prod Mailtrap token (sandbox or test domain) and confirm receipt, `reply_to`, category. Alternative: mock only — rejected.
- Proposal element addressed: Verify a real send path.
- Requirements and testability: manual verification recorded in the PR; token supplied via env, never committed.

### Decision 4: Lockfile regenerated after rebase

- Chosen: rebase on origin/main, then regenerate `package-lock.json` (checkout main's lock, re-run the install for mailtrap) rather than hand-merging. Alternative: hand-merge conflicts — rejected, error-prone.
- Proposal element addressed: Risks (lockfile conflicts).
- Requirements and testability: `npm ci` succeeds; lock diff contains only mailtrap-related changes.

## Risks / Trade-offs

- See proposal. Trade-off: manual real-send check is not automated.

## Rollback / Mitigation

- Trigger: failed sends or build break after merge. Steps: revert the PR (restores `^4.10.0` and lockfile). No data migration. Verify with a feedback send and `npm ci`.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix on the branch; do not waive or bypass gates.
- If security checks fail: stop, assess the advisory, fix or escalate to the user; never disable checks.
- If required reviews are blocked/stale: address comments and resolve threads; ping the user after 24h.
- Escalation path and timeout: report to the user after one failed fix attempt per failing check.

## Open Questions

- None. (Changelog contents are reviewed during apply.)
