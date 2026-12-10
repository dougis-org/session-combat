# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): pr-review-toolkit:review-pr, repository owner | Required approvals: all required CI checks and quality gates; zero open review threads

## Preparation

- [ ] Enter the change's worktree `.worktrees/chapter-guide-editing-ui` (create from `origin/main` if missing), run `git submodule update --init .github/openspec-shared`, and confirm the branch is pushed to remote — verify: `git status` clean on branch `chapter-guide-editing-ui`; `openspec status --change chapter-guide-editing-ui` resolves the schema

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation
- [ ] Check whether `jest-axe` is a dev dependency (`package.json`); record the result so task 9 chooses axe vs explicit role/label assertions

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [ ] Mark issue #854 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Pure draft module `lib/utils/campaignGuideDraft.ts` (`DraftSection`, `toDraft`, `toPayload`, `createDraftSection` with random-id fallback, `isDirty`, `validateDraft` using `CHAPTER_SECTION_LIMITS`, `moveSection`) — requirement: Draft validation mirrors the server — verify: `npx jest tests/unit/utils/campaignGuideDraft.test.ts`; tests: T1–T9
- [ ] 2. Save client `lib/utils/guideClient.ts` (`saveChapterSections`: encoded URL, `PUT`, result mapping, verbatim server error, fallback message, network error status 0, `AbortError` rethrown, `// nosemgrep`) — requirement: Save a chapter's sections — verify: `npx jest tests/unit/utils/guideClient.test.ts`; tests: T10–T15
- [ ] 3. Hook `lib/hooks/useUnsavedChangesGuard.ts` (`beforeunload` + capture-phase same-origin link interception, cleanup on clean/unmount) — requirement: Unsaved-changes protection — verify: `npx jest tests/unit/hooks/useUnsavedChangesGuard.test.tsx`; tests: T16–T21
- [ ] 4. Extract `KIND_STYLES` to `lib/components/ChapterGuide/kindStyles.ts` and add `pushDisabled` (disabled + hint title) to `GuideSectionBlock` — requirement: Push is gated by saved content — verify: existing `GuideSectionBlock`/`ChapterGuide` tests unchanged and green plus new case; tests: T22–T23
- [ ] 5. `FieldCounter.tsx` and `SectionEditorCard.tsx` (labels, counters, inline errors, `aria-invalid`/`aria-describedby`, move/delete buttons, no `maxLength`) — requirements: Draft validation mirrors the server; Delete and reorder sections — verify: `npx jest tests/unit/components/ChapterGuideEditor.test.tsx`; tests: T24–T30
- [ ] 6. `ChapterGuideEditor.tsx` (section list, `Add section` with limit, save error alert, `Save`/`Cancel`, status announcements, delete confirm via `useConfirmDialog`, focus management) — requirements: Chapter Guide edit mode; Delete and reorder sections; Editor accessibility and focus management — verify: same RTL file; tests: T31–T40
- [ ] 7. Wire `ChapterGuide.tsx`: `EditSession` state, `Edit guide` / empty-state `Add section`, save flow (abort ref, response replaces `guideMap`, `Chapter guide saved` status), guarded chapter nav via `requestSelectChapter` + discard dialog, `useUnsavedChangesGuard`, collapsible `<details>` Saved version region with `pushDisabled` — requirements: Save a chapter's sections; Unsaved-changes protection; Push is gated by saved content; MODIFIED Chapter Guide UI and scene push workflow — verify: `npx jest tests/unit/components/ChapterGuide.test.tsx`, existing cases unchanged; tests: T41–T58
- [ ] 8. Optional contract round-trip integration test (`tests/integration/campaigns/guideEdit.integration.test.ts`) only if cheap — verify: `npm run test:integration -- --forceExit` includes it; tests: T59
- [ ] 9. Accessibility assertions (roles, names, focus order; axe only if `jest-axe` present) — requirement: Editor accessibility and focus management — verify: RTL tests green; tests: T36–T40, T60
- [ ] 10. Playwright spec `tests/e2e/campaign-guide-edit.spec.ts` (7 tests, real API, no guide-route mocking, isolated campaign per test, no fixed sleeps) — requirements: all — verify: `npx playwright test tests/e2e/campaign-guide-edit.spec.ts` green locally and in CI; tests: E1–E7
- [ ] 11. Validate the delta spec (promotion into `openspec/specs/chapter-guide/spec.md` happens at archive) — verify: `openspec validate chapter-guide-editing-ui --strict` exits 0; tests: none

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run the repo's local equivalents of its CI checks: `npm run lint`, `npm run typecheck`, `npm run test:unit` (coverage thresholds), `npm run test:ci`, `npm run build`, `npm run test:e2e` (at least the new spec plus `tests/e2e/campaigns.spec.ts` and `tests/e2e/adventure-import-guide.spec.ts` as regressions), and the repo's security checks per CI config. All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #854`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)

## Workflow follow-up

- Manual QA checklist in the PR description: keyboard-only add/reorder/delete/save, screen-reader announcement of reorder, 200% zoom, narrow viewport.
- Candidate follow-up issue (not in this change): Back/Forward interception.
