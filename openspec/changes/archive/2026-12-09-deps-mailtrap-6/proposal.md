## GitHub Issues

#875

## Why

- Problem statement: `mailtrap` is pinned at `^4.10.0`; two majors behind (6.3.0). Staying behind forgoes fixes and leaves the dependency drifting from the Node >=22 baseline.
- Why now / impact: Part of the batch of dependency upgrades. Only consumer is `lib/email.ts` (feedback #650 and password-reset emails), so blast radius is small but email failures are silent to users.
- Current vs desired behavior: `MailtrapClient({ token })` + `client.send({...})` on 4.10. Desired: same externally observable behavior (same payloads, `FEEDBACK_TO_EMAIL`/`MAILTRAP_FROM_EMAIL`/`MAILTRAP_TOKEN` handling unchanged) on 6.3.0.
- Constraints, assumptions, edge cases:
  - 6.3.0 requires Node >=22; project engines is `>=24.0.0` — satisfied.
  - 6.3.0 adds optional peers `nodemailer ^9||^10` and `@types/nodemailer`; only needed for the nodemailer transport, which we do not use. Assumption: no peer install needed.
  - 5.x/6.x changelogs have not been reviewed yet; assumption is the `send()` API and `reply_to`/`category` fields are unchanged. Verified during apply.
  - Parallel dependency-upgrade changes also touch `package.json`/`package-lock.json`; lockfile must be regenerated, not hand-merged.

## Scope

### In Scope

- Bump `mailtrap` to `^6.3.0` in `package.json` and regenerate `package-lock.json`.
- Review 5.x and 6.x changelogs; adjust client init / send payloads in `lib/email.ts` if required.
- Update mocks/tests (`tests/unit/lib/email.test.ts`, `tests/unit/app/api/feedback/route.test.ts`) if the API changed.
- Verify a real send path in a non-prod environment.

### Out of Scope (non-goals)

- Adopting the nodemailer transport or installing its optional peers.
- Changing email content, env var names, or `FEEDBACK_TO_EMAIL` handling.
- Other dependency upgrades or the Node alignment issue.

## What Changes

- `package.json` / `package-lock.json`: `mailtrap` 4.10 → 6.3.0.
- `lib/email.ts` and related tests: only if the changelogs require it.
- No behavior change: no capabilities added or modified (`skip_specs: true`, pure dependency upgrade).

## Risks

- Breaking API change in 5.x/6.x silently breaks sends / Impact: feedback and password-reset emails fail / Mitigation: changelog review, unit tests, real non-prod send.
- Lockfile conflicts with parallel dependency PRs / Impact: merge friction or inconsistent lock / Mitigation: rebase on origin/main and regenerate the lockfile before opening the PR.
- Unexpected peer-dependency warnings or install failures / Impact: CI install breaks / Mitigation: confirm peers are optional; `npm ci` in CI.

## Open Questions

- No unresolved ambiguity exists. (Changelog findings may refine tasks during apply; any scope change follows Change Control.)

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
