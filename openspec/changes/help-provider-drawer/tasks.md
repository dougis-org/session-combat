# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude agent | Reviewer(s): human maintainer | Required approvals: 0 (`ci-gate` + Codacy required checks)

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-provider-drawer` and confirm the branch is pushed to remote
- [ ] Check whether #899 (`/help` route) is merged and set `helpCenterAvailable` in `lib/components/help/helpData.ts` accordingly
- [ ] Confirm #897 and #898 are merged and re-verify the consumed contracts listed in `openspec/changes/help-provider-drawer/design.md` (Context); if they differ, update design.md and specs before coding

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user, and wait

## Execution

Write the failing test first for each item.

- [ ] Mark issue #902 in-progress (skip if already labeled)
- [ ] 1. Add `app/api/help/articles/[...slug]/route.ts` with slug allowlist — verify: `npm run test:unit -- tests/unit/help/articleRoute.test.ts` passes; tests: T13, T14, T28
- [ ] 2. Add `lib/components/help/helpData.ts` adapter, `HelpProvider`/`useHelp` in `lib/components/help/HelpProvider.tsx`, and mount in `app/providers.tsx` — verify: `tests/unit/help/HelpProvider.test.tsx` passes; tests: T1, T2, T3
- [ ] 3. Add `lib/components/help/HelpDrawer.tsx` Radix `Dialog` shell (slide-over, focus, Escape, responsive classes) — verify: `tests/unit/help/HelpDrawer.a11y.test.tsx` passes; tests: T21, T22, T23, T30
- [ ] 4. Add For This Page section and lazy role resolver with pill default — verify: `tests/unit/help/HelpDrawer.context.test.tsx` passes; tests: T4, T5, T6
- [ ] 5. Add Fuse search, `All`/`DM`/`Player` pills and empty state — verify: `tests/unit/help/HelpDrawer.search.test.tsx` passes; tests: T7, T8, T24
- [ ] 6. Add inline reader (fetch, back, anchor scroll, full-guide link, fallback) — verify: `tests/unit/help/HelpDrawer.reader.test.tsx` passes; tests: T9, T10, T11, T12, T26
- [ ] 7. Add `Shortcuts` tab — verify: `tests/unit/help/HelpDrawer.shortcuts.test.tsx` passes; tests: T15
- [ ] 8. Add pinned footer and provider-hosted `FeedbackModal` handoff — verify: `tests/unit/help/HelpDrawer.footer.test.tsx` passes; tests: T16, T17, T29
- [ ] 9. Add global `?` listener with `isEditableTarget` gating — verify: `tests/unit/help/helpShortcut.test.tsx` passes; tests: T18, T19, T20, T25, T27

Reuse existing project code before writing new logic (`FeedbackModal`, `useIsDM`, `useAuth`, `Modal` stack).

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent, apply clearly-correct findings, re-run tests

## Validation

- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap for build/commit; see `WARNINGS.md`); all pass before push
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #902` and `Part of #896`
- [ ] Mark issue #902 in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (at most two fix iterations, then escalate)
- [ ] Enable auto-merge with `--squash` (never `--admin`) only after the triage loop is clean, then watch until `MERGED`

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive`
