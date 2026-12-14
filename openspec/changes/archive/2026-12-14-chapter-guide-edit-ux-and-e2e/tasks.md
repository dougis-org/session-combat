# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Agent (apply session) | Reviewer(s): repo owner (dougis) | Required approvals: 1 plus required CI checks

## Preparation

- [x] Enter the change's worktree `.worktrees/chapter-guide-edit-ux-and-e2e` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue #854 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Create `lib/components/ChapterGuide/FieldCounter.tsx` rendering `{count} / {max}` (red when over limit, no `aria-live`) — verify: `npx jest tests/unit/components/FieldCounter.test.tsx`; tests: T1-T2
- [x] 2. Enhance `lib/components/ChapterGuide/SectionEditor.tsx` with live `FieldCounter`s (`200` / `5000` from `CHAPTER_SECTION_LIMITS`), live over-limit errors (`aria-invalid`, `aria-describedby`), focus to first invalid field on Save, and `onDirtyChange` / dirty-aware `onCancel` — verify: `npx jest tests/unit/components/SectionEditor.test.tsx`; tests: T3-T8
- [x] 3. Create `lib/hooks/useUnsavedChangesGuard.ts` (`beforeunload` + capture-phase same-origin link interception while dirty, ignoring modified/`_blank`/`download`/hash/cross-origin clicks) — verify: `npx jest tests/unit/hooks/useUnsavedChangesGuard.test.tsx`; tests: T9-T13
- [x] 4. Wire `useUnsavedChangesGuard` and centralized `useConfirmDialog` in `lib/components/ChapterGuide/ChapterGuide.tsx` and `lib/components/ChapterGuide/GuideSectionBlock.tsx` for dirty chapter switching, blocked same-origin links, dirty inline Cancel, and modal section delete (`Delete section?`) — verify: `npx jest tests/unit/components/ChapterGuide.test.tsx`; tests: T14-T21
- [x] 5. Add save `AbortController` teardown + response-driven `guideMap` updates (deleting empty chapter keys), `{n} / 60 sections` counter, visually hidden `role="status"` announcements (save/move/delete), and post-move/post-delete focus tracking in `ChapterGuide.tsx` / `GuideSectionBlock.tsx` — verify: `npx jest tests/unit/components/ChapterGuide.test.tsx`; tests: T22-T27
- [x] 6. Add real-API Playwright E2E spec `tests/e2e/campaign-guide-edit.spec.ts` (no mocking of `/api/campaigns/*/guide*`) covering author-from-scratch, edit/keyboard-reorder/modal-delete + reload + GET pin, dirty chapter guard, `beforeunload`, push edited text, client over-limit + real `404 Chapter not found`, and non-DM redirect — verify: `npx playwright test tests/e2e/campaign-guide-edit.spec.ts`; tests: T28-T34

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #854`
- [x] Mark issue #854 in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [x] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
