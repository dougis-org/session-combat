# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `.claude/skills/openspec-apply-change` and `.claude/skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply agent) | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), `ci-gate` + Codacy required checks

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-public-center` and confirm the branch is pushed to remote; confirm #897 and #898 are merged (registry and search helper present in `lib/help/`) before starting

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task; write the failing test first.

- [ ] Mark issue #899 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Pure helpers in `lib/help/navigation.ts` (group by kind, role filter, sidebar, workflow neighbors, related) — verify: `npx jest tests/unit/help/navigation.test.ts`; tests: T1, T2, T3, T4, T5, T38
- [ ] 2. Responsive shell `app/help/layout.tsx` (no `ProtectedRoute`, sidebar disclosure below `lg`, design-system classes) — verify: `npx jest tests/unit/help/helpLayout.test.tsx`; tests: T6, T7
- [ ] 3. Landing `app/help/page.tsx` + `lib/components/help/HelpLanding.tsx` (search, role switcher, quickstart cards, browse sections) — verify: `npx jest tests/unit/components/help/HelpLanding.test.tsx tests/unit/help/helpLanding.metadata.test.ts`; tests: T8, T9, T10, T11, T12, T13, T14, T15, T36, T37, T38
- [ ] 4. Article components in `lib/components/help/` (`HelpSidebar`, `HelpToc`, `RoleBadge`, `WorkflowStepper`, `RelatedGuides`, `FeedbackTrigger`) — verify: `npx jest tests/unit/components/help`; tests: T16, T17, T18, T19, T20, T21, T22, T23, T24, T25
- [ ] 5. `app/help/[...slug]/page.tsx` with `generateStaticParams`, `generateMetadata`, `dynamicParams = false`, 404 on unknown — verify: `npx jest tests/unit/help/articleRoute.test.tsx`; tests: T26, T27, T28, T29, T39
- [ ] 6. Playwright smoke `tests/e2e/help-center.spec.ts` (logged-out access, navigation, role filter, search, mobile viewport) on the per-directory port from `tests/shared/port` — verify: `npx playwright test tests/e2e/help-center.spec.ts`; tests: T30, T31, T32, T33
- [ ] 7. Post-build check script `scripts/check-help-build.js` (asserts article routes are prerendered in `.next/prerender-manifest.json` and no `unified`/`remark`/`gray-matter` in `.next/static/chunks`) — verify: `npm run build && node scripts/check-help-build.js`; tests: T34, T35

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap; see `WARNINGS.md`). All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #899` and `Part of #896`
- [ ] Mark issue #899 in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
