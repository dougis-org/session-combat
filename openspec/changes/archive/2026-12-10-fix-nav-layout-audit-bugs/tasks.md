# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude agent | Reviewer(s): human maintainer | Required approvals: 0 (ci-gate + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/fix-nav-layout-audit-bugs` and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt and tell the user

## Execution

Write the failing test first for each item.

- [x] Mark issue #909 in-progress (skip if already labeled)
- [x] 1. Remove duplicate `NavBar` from `app/profile/page.tsx`, fix scroll container — verify: profile test passes; tests: T1
- [x] 2. Remove duplicate `SessionControl` from `app/campaigns/[id]/sessions/page.tsx` (surgical) — verify: sessions test passes; tests: T2
- [x] 3. Fix `lib/components/ActiveCampaignBanner.tsx` array parsing + active member filter + DM-first — verify: banner tests pass; tests: T3, T4, T5
- [x] 4. Add `Spells` link to `lib/components/NavBar.tsx` and `title` on `C` pill in `app/spells/page.tsx` — verify: tests pass; tests: T6, T7
- [x] 5. Add `Guide` link on active DM cards in `app/campaigns/page.tsx` (surgical) — verify: campaigns test passes; tests: T8

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent, apply clearly-correct findings, re-run tests

## Validation

- [x] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap for build/commit); all pass before push
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #909` and `Part of #896`
- [x] Mark issue #909 in-review (swap label from in-progress)
- [x] Run the apply skill's PR triage loop (at most two fix iterations, then escalate)
- [x] Enable auto-merge with `--squash` (never `--admin`) only after the triage loop is clean, then watch until `MERGED`

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [x] Run `/opsx:archive`
