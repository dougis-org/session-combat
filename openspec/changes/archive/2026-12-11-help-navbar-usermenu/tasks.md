# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude apply agent | Reviewer(s): Claude reviewer sub-agent, repo owner | Required approvals: 0 (ruleset: `ci-gate` + Codacy required)

## Preparation

- [x] Enter the change's worktree `.worktrees/help-navbar-usermenu` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [x] Mark issue #900 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Confirm #902 is merged and read the `useHelp()` contract in `lib/components/help/` and `app/providers.tsx` — verify: `openHelp`/`openFeedback` exist and `HelpProvider` mounts `FeedbackModal`; `npx tsc --noEmit` passes with `useHelp` mocks typed as `ReturnType<typeof useHelp>`; tests: T1. Hard gate: do not start until #902 is merged
- [x] 2. Update `lib/components/NavBar.tsx`: `?` calls `openHelp()`, new test id/aria, remove `FeedbackModal` and modal state — verify: `npx jest tests/unit/components/NavBar.test.tsx`; tests: T2, T3, T4, T9
- [x] 3. Update `lib/components/UserMenu.tsx`: add Help Center link and Send Feedback item in specified order — verify: `npx jest tests/unit/components/UserMenu.test.tsx`; tests: T5, T6, T7, T8
- [x] 4. Migrate `feedback-button` selectors in `tests/unit/components/NavBar.test.tsx` and `tests/unit/components/UserMenu.test.tsx` (FeedbackModal itself is unchanged) — verify: `npx jest tests/unit/components` and a search shows no stale id use; tests: T9, T10
- [x] 5. Add or update Playwright coverage for `?` -> drawer and UserMenu -> feedback under `tests/e2e/` — verify: `npx playwright test` on a free port (not 3000); tests: T11, T12, T13

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from README / CLAUDE.md / AGENTS.md / CI config (move `.antigravitycli` aside per `WARNINGS.md`). All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #900`
- [x] Mark issue in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [x] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)

## Workflow follow-up

- At archive, hand-merge (`--skip-specs`) `openspec/specs/feedback-help-menu/spec.md` and `openspec/specs/user-account-menu/spec.md` so they no longer say `?` opens `FeedbackModal` or that the account menu has a single item
- At archive, confirm `openspec/specs/help-entry-points/spec.md` exists with all four requirements promoted from this change (new capability), with `design.md` references repointed to the archived path
