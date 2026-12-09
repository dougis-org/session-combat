# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: @dougis (agent) | Reviewer(s): @dougis, review-pr sub-agent | Required approvals: 0 (`ci-gate` + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/deps-minor-patch-sweep` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Failing/baseline check first: capture a green baseline of all gates on unmodified `main` before bumping.

- [x] Mark issue #872 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Baseline: run `npm ci` and the lint, typecheck, unit, integration gates on the untouched branch — verify: all pass and `patch-package` reports the dice-box patch applied; tests: T1
- [x] 2. Bump runtime deps in `package.json` (`@opentelemetry/api`, `jsonwebtoken`, `lucide-react`, `mongodb`, `radix-ui` exact, `react`/`react-dom`) — verify: `npm ls` shows target versions; tests: T2
- [x] 3. Bump `@types/react` and `@types/react-dom` with the React family — verify: `npm ls react react-dom @types/react @types/react-dom` shows aligned single versions, `npm run typecheck` passes; tests: T3
- [x] 4. Bump dev deps (`@playwright/test`, `@swc/helpers` exact, `tailwindcss` + `@tailwindcss/postcss`, `@testcontainers/*`, `@testing-library/user-event`, `@types/jsonwebtoken`, `autoprefixer`, `eslint-plugin-react-hooks` exact, `pg`, `postcss`, `ts-jest`, `typescript-eslint` exact) — verify: `npm ls` shows targets, pinned entries remain exact; tests: T4
- [x] 5. Fix any lint/type/test breakage caused by the bumps, minimally; hold back a single package only if unfixable cheaply and note it in the PR — verify: gates green; tests: T5
- [x] 6. Confirm dice-box patch still applies on a clean `npm ci` — verify: postinstall output shows `@drdreo/dice-box-threejs@1.1.0` patch applied without errors; tests: T6
- [x] 7. Rebase on `origin/main` and regenerate the lockfile (see Validation) — verify: `git diff origin/main -- package-lock.json` contains no conflict markers and `npm ci` passes; tests: T7

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Immediately before opening the PR (other dependency-upgrade changes touch the same files): `git fetch origin && git rebase origin/main`. If `package.json` conflicts, resolve it by hand (keep both sets of intended bumps). For `package-lock.json`, never hand-merge: `git checkout origin/main -- package-lock.json` (or delete it), run `npm install` to regenerate it from the merged `package.json`, and commit it. Re-run the gates below after the rebase.
- [x] Run the repo's local equivalents of its CI checks: `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run test:integration`, `npm run test:e2e` (use a free port, not 3000), `npm run build`, plus coverage and security (Codacy) per CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push (no force-push), open PR to `main`; body includes `Closes #872`
- [x] Mark issue #872 in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate); resolve every review thread via GraphQL
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`; `main` is squash-only) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal with `--force`, branch prune)
