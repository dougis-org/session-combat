# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply agent) | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), `ci-gate` + Codacy required checks

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-route-context-integrity` and confirm the branch is pushed to remote
- [ ] Confirm #897 is merged and `lib/help/schema.ts` and `lib/help/registry.ts` exist on `main`; if not, halt and tell the user (apply is blocked by #897)

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Write the failing test first for each item.

- [ ] Mark issue #898 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Add `lib/help/routeContext.ts` pattern matching and path normalization — verify: `npx jest tests/unit/help/routeContext.test.ts`; tests: T1, T2, T3, T4, T27
- [ ] 2. Add ranking and role filtering with secondary cap — verify: `npx jest tests/unit/help/routeContext.test.ts`; tests: T5, T6, T7, T8, T9, T28
- [ ] 3. Add determinism, app-route sweep and performance tests — verify: `npx jest tests/unit/help/routeContext.test.ts`; tests: T10, T11, T12
- [ ] 4. Add `tests/unit/help/integrityRules.ts` frontmatter, related and internal-link rules (reuse #897 schema and anchor helper) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts`; tests: T13, T14, T15, T16, T17, T29
- [ ] 5. Add app route enumeration and route rule — verify: `npx jest tests/unit/help/contentIntegrity.test.ts`; tests: T18, T19, T30
- [ ] 6. Add brand-voice and uniqueness rules — verify: `npx jest tests/unit/help/contentIntegrity.test.ts`; tests: T20, T21, T22, T23, T24
- [ ] 7. Wire `tests/unit/help/contentIntegrity.test.ts` over real `content/help` with failing fixtures per rule; confirm it runs in `npm run test:unit` and passes with zero articles — verify: `npm run test:unit`; tests: T25, T26

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap; see `WARNINGS.md`). All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #898` and `Part of #896`
- [ ] Mark issue #898 in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
