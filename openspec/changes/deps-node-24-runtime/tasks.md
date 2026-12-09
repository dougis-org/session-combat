# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): dougis | Required approvals: 0 (ci-gate and Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-node-24-runtime` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [x] Mark issue #873 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Add a failing check that asserts Dockerfile and workflow Node pins are Node 24 — verify: check fails before change; tests: T1, T2
- [x] 2. Set `ARG NODE_VERSION` in `Dockerfile` and all five `node-version` entries in `.github/workflows/build-test.yml` to the same current Node 24 LTS patch — verify: check from task 1 passes, `grep -n "22\." Dockerfile .github/workflows/build-test.yml` finds no Node pin; tests: T1, T2
- [x] 3. Bump `@types/node` to `^24.19.4` in `package.json` and `package-lock.json` — verify: `npm ls @types/node` shows 24.x, `npx tsc --noEmit` passes; tests: T3
- [x] 4. Verify Node 24 runtime: `docker build .` succeeds (incl. `npm ci` with `patch-package`) and `docker run --rm <image> node --version` prints v24; run unit, integration and build locally on Node 24 — verify: all exit 0; tests: T4, T5
- [x] 5. Rebase on `origin/main` and regenerate the lockfile (do not hand-merge `package-lock.json`): resolve `package.json` conflicts only, then `git checkout origin/main -- package-lock.json && npm install`, re-apply the `@types/node` bump if lost — verify: `npm ci` succeeds and `git diff origin/main -- package-lock.json` shows only this change's deltas; tests: T3, T4

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Re-confirm rebase on `origin/main` with a regenerated `package-lock.json` immediately before opening the PR (task 5)
- [ ] Commit, push (no force-push), open PR to `main`; body includes `Closes #873`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
