# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply session) | Reviewer(s): dougis | Required approvals: 0 (`ci-gate` + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-mailtrap-6` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [x] Mark issue #875 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Read the mailtrap 5.x and 6.x changelogs; record any API/option changes (client init, `send` fields, types) in a note in the PR — verify: note lists each change or states "none"; tests: T1
- [x] 2. Bump `mailtrap` to `^6.3.0` in `package.json`; install without nodemailer peers; run `npx tsc --noEmit` first (failing types are the failing test) — verify: typecheck result recorded; tests: T1, T2
- [x] 3. Adapt `lib/email.ts` and mocks in `tests/unit/lib/email.test.ts` and `tests/unit/app/api/feedback/route.test.ts` only as the changelog/typecheck require; failing test first — verify: `npx jest tests/unit/lib/email.test.ts tests/unit/app/api/feedback/route.test.ts` passes; tests: T3, T4, T5
- [ ] 4. Real send verification in a non-prod environment (feedback email and password-reset email via non-prod Mailtrap token supplied by env, never committed); confirm delivery, `reply_to`, category — verify: result noted in PR; tests: T6 — NOT DONE: no Mailtrap token available; manual check deferred (see PR #881)
- [x] 5. Confirm `FEEDBACK_TO_EMAIL`, `MAILTRAP_TOKEN`, `MAILTRAP_FROM_EMAIL` handling is unchanged — verify: existing env-handling tests pass unmodified; tests: T5
- [x] 6. Rebase on `origin/main`, then regenerate `package-lock.json` (take main's lockfile and re-run the mailtrap install; do NOT hand-merge conflicts) before opening the PR — verify: `npm ci` succeeds and the lock diff only contains mailtrap-related changes; tests: T2

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [ ] All tasks above marked complete — not true: task 4 (real send) deferred

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #875`
- [x] Mark issue in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`; main is squash-only) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync with `--skip-specs` as this change has `skip_specs: true`, single-commit archive via doc-branch PR with auto-merge, worktree removal with `--force`, branch prune)
