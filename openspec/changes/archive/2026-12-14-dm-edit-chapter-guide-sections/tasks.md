# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply session) | Reviewer(s): repo owner (dougis) | Required approvals: 1 plus required CI checks

## Preparation

- [x] Enter the change's worktree `.worktrees/dm-edit-chapter-guide-sections` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue #956 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Add pure helpers `addSection`, `updateSection`, `removeSection`, `moveSection`, `generateSectionId` in `lib/utils/guideSectionEdits.ts` — verify: `npx jest tests/unit/utils/guideSectionEdits.test.ts`; tests: T1-T5
- [x] 2. Refactor `ChapterGuide.tsx` to a single `saveSections` helper (PUT full array, update `guideMap` only on 2xx, `saving` flag) and move map upload onto it — verify: existing map upload tests in `tests/unit/components/ChapterGuide.test.tsx` still pass; tests: T6-T8
- [x] 3. Create `lib/components/ChapterGuide/SectionEditor.tsx` (kind, title, text, Save/Cancel, limit validation from `CHAPTER_SECTION_LIMITS`, monospace textarea for ASCII maps) — verify: `npx jest tests/unit/components/SectionEditor.test.tsx`; tests: T9-T13
- [x] 4. Wire Add section (button below list and in empty state, disabled at 60) in `lib/components/ChapterGuide/ChapterGuide.tsx` — verify: component test adds a section to an empty chapter; tests: T14-T16
- [x] 5. Add Edit to `lib/components/ChapterGuide/GuideSectionBlock.tsx`; map sections edit title/text only and keep `imageUrl` — verify: component tests; tests: T17-T20
- [x] 6. Add Delete with inline confirm to `GuideSectionBlock.tsx` and wire to `saveSections` — verify: component tests; tests: T21-T23
- [x] 7. Add Move up/Move down on text sections with boundary disabling and swap within the full array — verify: component tests; tests: T24-T26
- [x] 8. Surface server error text and disable controls during in-flight save — verify: component tests; tests: T27-T28
- [x] 9. Update `openspec/specs/chapter-guide` docs if the repo's archive flow requires it, and note the feature in any user-facing guide docs found under `docs/` — verify: `openspec validate dm-edit-chapter-guide-sections --strict`

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #956`
- [x] Mark issue in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [x] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
