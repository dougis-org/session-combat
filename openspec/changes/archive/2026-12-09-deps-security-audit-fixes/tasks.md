# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): review-pr sub-agent, dougis | Required approvals: 0 (ci-gate + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-security-audit-fixes` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [x] Mark issue #871 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Bump `next` to 16.5.1, `@next/eslint-plugin-next` to 16.5.1 (pinned), `zod` to 4.6.7 — verify: `npm ls next @next/eslint-plugin-next zod`; tests: T1
- [x] 2. Run `npm audit fix` (no `--force`); add `overrides` only where a parent cannot move, noting each in the PR — verify: `npm audit --omit=dev` shows 0 critical/high; tests: T2, T3
- [x] 3. Fix any type/lint/code breakage from the upgrades (failing test first) — verify: typecheck, lint, unit and integration pass; tests: T4
- [x] 4. Rebase on `origin/main` and regenerate `package-lock.json` (delete conflicted lockfile and run `npm install`; do NOT hand-merge) before opening the PR; re-run audit — verify: `npm ci` succeeds, `npm audit --omit=dev` still clean; tests: T5
- [x] 5. Run e2e on a free port (not 3000) — verify: e2e suite passes; tests: T6

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #871`
- [x] Mark issue in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
