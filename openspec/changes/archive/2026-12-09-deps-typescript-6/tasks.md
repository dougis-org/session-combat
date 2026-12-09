# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): review-pr sub-agent, Codacy | Required approvals: 0 (ruleset; `ci-gate` + Codacy required)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-typescript-6` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [x] Mark issue #874 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Establish baseline on TS 5.9: run `npm run typecheck`, `npm run lint`, `npm run test:unit` and record results — verify: all pass; tests: T1
- [x] 2. Bump `typescript` to `~6.0.3` in `package.json`, run `npm install`; confirm `npm ls typescript` shows 6.0.3 with no peer errors — verify: `npm ls typescript`; tests: T2
- [x] 3. Run `npm run typecheck`; fix new errors/deprecations (tsconfig options first, then source) with minimal edits, no blanket `ignoreDeprecations`/`@ts-ignore` — verify: typecheck exits 0; tests: T3
- [x] 4. Run `npm run test:unit` and `npm run test:ci` (ts-jest); fix ts-jest/TS 6 issues — verify: green; tests: T4
- [x] 5. Run `npm run lint`; fix typescript-eslint/TS 6 issues — verify: exit 0; tests: T5
- [x] 6. Run `npm run build` (Next 16.x); confirm Next accepts TS 6 and auto-edits to tsconfig are reviewed — verify: build succeeds; tests: T6
- [x] 7. Rebase on `origin/main`, then regenerate `package-lock.json` (delete it and `npm install`, never hand-merge); confirm diff is only TS-related and `npm ci` succeeds — verify: `npm ci`; tests: T7

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Re-run after rebase: `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run test:ci`, `npm run build`; security and coverage checks per CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #874`
- [x] Mark issue in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (use `--skip-specs`; change has no spec deltas)
