# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply agent) | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), `ci-gate` + Codacy required checks

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-inline-tips-prefs` and confirm the branch is pushed to remote
- [ ] Confirm #897 and #902 are merged and note the exact export names for `HelpTopicId`, the anchor type and the open-help action; halt and report if either is unmerged

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Write the failing test first for each item.

- [ ] Mark issue #901 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Add `help` domain (types, defaults, `isValidDismissedTips`, `KEY_VALIDATORS`, `cloneDefaults`) in `lib/preferences/schema.ts` — verify: `npx jest tests/unit/lib/preferences/schema.test.ts`; tests: T1, T2, T3, T4, T5
- [ ] 2. Extend `PreferencePath` and sparse-merge path list in `lib/preferences/usePreferences.tsx` — verify: `npx jest tests/unit/lib/preferences/usePreferences.test.tsx`; tests: T6, T7, T22
- [ ] 3. Create `lib/components/help/useHelpHints.ts` (`dismissTip` with validation, dedupe, oldest-eviction and a latest-value ref; `resetDismissed`) — verify: `npx jest tests/unit/components/help`; tests: T8, T9, T23, T24
- [ ] 4. Create `lib/components/help/HelpTip.tsx` with typed `topicId`/`anchor`, optional `tipId`, frontmatter copy, `ready` gate and "Dismiss tip" action — verify: `npx jest tests/unit/components/help` and `npm run typecheck`; tests: T10, T11, T17, T25, T26, T27
- [ ] 5. HelpTip keyboard contract and "Read more" drawer deep link — verify: `npx jest tests/unit/components/help`; tests: T12, T13
- [ ] 6. Create `lib/components/help/InlineHelpLink.tsx` and `lib/components/help/EmptyStateGuide.tsx`; honor `help.showInlineHints` — verify: `npx jest tests/unit/components/help`; tests: T14, T15, T16, T18
- [ ] 7. Add "Help & Onboarding" section to `app/profile/page.tsx` — verify: `npx jest tests/unit/app/profile/page.test.tsx`; tests: T19, T20, T21

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap; see `WARNINGS.md`). All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #901` and `Part of #896`
- [ ] Mark issue #901 in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
