# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): dougis | Required approvals: 0 (repo ruleset; `ci-gate` + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-test-lint-tooling-majors` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Each bump is its own commit. Baseline first: record `npm run lint`, `npm run typecheck`, `npm run test:unit` results on the unmodified branch.

- [x] Mark issue #876 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Bump `@testing-library/jest-dom` to `^8.0.0`; fix `jest.setup.ts` imports only if needed — verify: `npm run typecheck` and `npm run test:unit` pass; tests: T1, T2
- [x] 2. Commit jest-dom bump separately after lint, typecheck, unit tests are green — verify: `git log` shows one commit touching only jest-dom (+ lockfile, + setup fix if any); tests: T1, T2
- [x] 3. Bump `eslint-import-resolver-typescript` to exact `4.4.6`; verify alias resolves and bogus scratch import is flagged (scratch file deleted, not committed) — verify: `npm run lint` output matches baseline; tests: T3, T4
- [x] 4. Bump `globals` to exact `17.15.0`; adjust `eslint.config.mjs` only if environments were removed/renamed — verify: `npm run lint` no new `no-undef`; tests: T5; commit separately
- [x] 5. Rebase on `origin/main`; if `package-lock.json` conflicts, take main's version and regenerate with `npm install` (do NOT hand-merge); re-run lint, typecheck, unit tests — verify: `npm ci` succeeds and lockfile diff covers only these three packages and their transitive deps; tests: T6

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: `npm run lint`, `npm run typecheck`, `npm run test:unit`, build, `npm audit` (no new high/critical), and coverage requirements per README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push (no force-push), open PR to `main`; body includes `Closes #876`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`; main is squash-only) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
