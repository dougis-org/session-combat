## Context

- `lib/components/ChapterGuide/ChapterGuide.tsx` currently owns `guideMap`, `selectedChapterId`, `addingSection`, `editingIds`, `saving`, `uploadingMap`, and `saveSections(next)`. It renders `Chapter Maps` (sections with `imageUrl`) and text sections via `GuideSectionBlock`, with inline editing powered by `SectionEditor`.
- `lib/hooks/useConfirmDialog.tsx` provides a reusable `confirm(options)` + `dialog` hook backed by `ConfirmDialog` (`Modal` with focus trap and Escape dismissal).
- `lib/utils/campaignGuide.ts` exports `CHAPTER_SECTION_LIMITS` (`titleMaxLength: 200`, `textMaxLength: 5000`, `maxPerChapter: 60`) and is client-safe (imports only `zod` and types).
- `PUT /api/campaigns/[id]/guide/[chapterId]` returns `200 { chapterId, sections }` (exact stored sections) and treats `sections: []` as clearing the chapter entry.

## Goals / Non-Goals

- Technical goals: keep `SectionEditor` self-contained for field validation/counters while lifting dirty-state aggregation and modal confirmation orchestration cleanly to `ChapterGuide`; avoid breaking Chapter Maps (`imageUrl`) or ASCII-map editing; keep the Playwright E2E spec deterministic and free of route mocks.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Reusable `FieldCounter` and live over-limit validation in `SectionEditor`

- Chosen: add `lib/components/ChapterGuide/FieldCounter.tsx` rendering `<span id={id}>` with `{count} / {max}` (red styling when `count > max`, no `aria-live`). In `SectionEditor.tsx`, compute per-field errors (`titleError`, `textError`) derived from `CHAPTER_SECTION_LIMITS`:
  - Over-limit errors (`Title must be at most 200 characters.`, `Text must be at most 5000 characters.`) display live as the user types/pastes (no HTML `maxLength` attribute so pastes are never silently truncated).
  - Blank-text error (`Text is required.`) displays after Save is attempted or after the text field is blurred/touched.
  - Each input sets `aria-invalid={Boolean(fieldError) || undefined}` and `aria-describedby` pointing to its counter id (and error id when shown).
  - On Save with invalid fields, do not call `onSave`; move focus to the first invalid field (`title` if `titleError`, else `text`).
  - Alternative: validate only on Save or use native `maxLength`; rejected because silent truncation loses pasted text and delayed feedback forces guesswork near limits.
- Proposal element addressed: `FieldCounter`, live over-limit validation, shorter user-friendly messages, focus-to-first-invalid-field.
- Requirements and testability: functional — counters render exact lengths, over-limit turns red and blocks Save, blank text shows `Text is required.` and focuses textarea; non-functional (a11y) — counters have no `aria-live`, inputs wire `aria-invalid` and `aria-describedby`. Spec: "Live character and section counters with focus on invalid save".

### Decision 2: Dirty tracking across inline editors and `useUnsavedChangesGuard`

- Chosen:
  - `SectionEditor` computes `dirty` by comparing current `(kind, title, text)` against its initial snapshot (`initial?.kind ?? 'dm-notes'`, `initial?.title ?? ''`, `initial?.text ?? ''` — for a new Add editor, `dirty` is true when `title.length > 0 || text.length > 0 || kind !== 'dm-notes'`, or more intuitively when `title.length > 0 || text.length > 0` so merely changing the kind dropdown on an empty Add form does not block navigation; for Edit, any change to `kind`, `title`, or `text` marks it dirty). Reports `onDirtyChange?.(dirty)` via effect (and `false` on unmount).
  - `ChapterGuide` tracks `dirtyKeys: ReadonlySet<string>` (keyed by `'__add__'` or `section.id`), deriving `hasDirtyEdits = dirtyKeys.size > 0`.
  - New `lib/hooks/useUnsavedChangesGuard.ts`:
    ```ts
    export function useUnsavedChangesGuard(
      dirty: boolean,
      options: { onBlockedNavigation: (proceed: () => void) => void },
    ): void
    ```
    When `dirty` is true: (a) registers a `beforeunload` handler calling `e.preventDefault()` and setting `e.returnValue = ''`; (b) registers a capture-phase `click` listener on `document` that inspects `target.closest('a[href]')`, ignores non-primary buttons (`e.button !== 0`), modifier keys (`metaKey || ctrlKey || shiftKey || altKey`), `target="_blank"`, `download`, cross-origin URLs, and same-document `#hash`-only changes, and for remaining same-origin links calls `e.preventDefault()`, `e.stopPropagation()`, and `onBlockedNavigation(() => router.push(nextHref))`. Removes both listeners when `dirty` becomes false or on unmount.
  - Alternative: keep `navLocked` disabling chapter navigation whenever any editor is open; rejected because it blocks switching chapters on a clean editor and provides zero protection against tab reload or clicking campaign nav links.
- Proposal element addressed: `useUnsavedChangesGuard`, dirty-aware chapter switching, link-click interception.
- Requirements and testability: functional — `beforeunload` active only while dirty, same-origin links prompt and navigate only on confirm, external/modified/hash/`_blank` links are ignored, chapter nav prompts only when dirty; non-functional (reliability) — listeners always cleaned up on clean/unmount. Spec: "Unsaved changes guard for navigation, links, and cancel".

### Decision 3: Centralized `useConfirmDialog` for dirty Cancel, chapter switch, link discard, and Delete

- Chosen: `ChapterGuide` owns a single `useConfirmDialog()` instance and renders `{confirmDialog}` once:
  - **Dirty discard** (shared by chapter switch, blocked same-origin link click, and dirty inline `Cancel`): `variant: 'danger'`, title `Discard unsaved changes?`, message `You have unsaved edits to this chapter's guide. Discard them and continue?`, `confirmLabel: 'Discard changes'`, `cancelLabel: 'Keep editing'`.
    - On dirty `Cancel` inside a `SectionEditor`: `SectionEditor` passes `isDirty` to `onCancel(isDirty)` (or `GuideSectionBlock` / `ChapterGuide` routes through a `requestCancel(isDirty, close)` helper). When `!isDirty`, closes immediately; when `isDirty`, opens the discard dialog and closes only on confirm.
    - On chapter switch confirm: clears `addingSection`, clears `dirtyKeys`, and switches `selectedChapterId` (which remounts section blocks for the new chapter via `key={`${selectedChapter.id}-${section.id}`}`).
  - **Delete section**: `GuideSectionBlock` calls `controls.onDelete()` directly (removing its inline `confirmingDelete` UI); `ChapterGuide` opens `useConfirmDialog` with `variant: 'danger'`, title `Delete section?`, message `Delete section${section.title ? ` "${section.title}"` : ''}? This cannot be undone.`, `confirmLabel: 'Delete section'`, `cancelLabel: 'Keep section'`, and runs the PUT on confirm.
  - Alternative: per-block `useConfirmDialog` instances; rejected because a single dialog in `ChapterGuide` avoids mounting N modal portals and guarantees at most one modal is active.
- Proposal element addressed: modal delete confirmation, dirty Cancel prompt, dirty chapter-switch/link discard modal.
- Requirements and testability: functional — Delete opens modal and only sends PUT on confirm; dirty Cancel opens modal and discards only on confirm; clean Cancel closes with no modal; non-functional (a11y) — `ConfirmDialog` traps focus and closes on Escape. Spec: "DM can delete a guide section with confirmation", "Unsaved changes guard for navigation, links, and cancel".

### Decision 4: Save `AbortController`, response-driven state, status announcements, and post-action focus

- Chosen:
  - `ChapterGuide` holds `saveAbortRef = useRef<AbortController | null>(null)` and `isMountedRef = useRef(true)` (aborted on unmount in an effect cleanup). `saveSections(next)` passes `signal: controller.signal` to `fetch`, ignores `AbortError`, and on `200` reads `const data = (await res.json()) as { sections?: ChapterSection[] }`, updating `guideMap` with `data.sections ?? next` (deleting the `chapterId` key from `guideMap` when the resulting array is empty).
  - Visually hidden `<div role="status" aria-live="polite" className="sr-only">{statusMessage}</div>` in `ChapterGuide`, updated on:
    - Add or edit save success: `Chapter guide saved`
    - Move success: `Section moved to position {newOneBasedTextIndex} of {textSections.length}`
    - Delete success: `Section deleted, {remainingCount} remaining`
    - Cleared on chapter change or next edit/save start so repeat actions re-announce cleanly.
  - Post-move and post-delete focus:
    - Maintain a `pendingFocusRef` (`{ type: 'move'; sectionId: string; direction: 'up' | 'down' } | { type: 'delete'; nextSectionId: string | null }`) resolved in a `useEffect` after `sections` updates:
      - After move: focus the moved section's same direction button if enabled, else the opposite move button (`data-section-id` + button role/name lookup within the guide container).
      - After delete: focus the `Edit` button of `nextSectionId` (next text section, or previous if last was deleted), or `addButtonRef` if none remain.
  - Add `{sections.length} / {CHAPTER_SECTION_LIMITS.maxPerChapter} sections` text beside the `Add section` button.
- Proposal element addressed: save `AbortController`, response-driven state, `{n} / 60 sections` counter, `role="status"` announcements, post-move/post-delete focus.
- Requirements and testability: functional — unmount aborts in-flight PUT with no state update, `200` response sections replace local state, status region announces save/move/delete, focus moves deterministically; non-functional (reliability/a11y) — no post-unmount React warnings, keyboard-only reorder/delete preserves focus continuity. Spec: "Failed saves do not desync the UI", "Accessibility status announcements and focus management".

### Decision 5: Real-API Playwright E2E spec (`tests/e2e/campaign-guide-edit.spec.ts`)

- Chosen: add `tests/e2e/campaign-guide-edit.spec.ts` following `tests/e2e/campaigns.spec.ts` and `tests/e2e/helpers/{actions,db,isolation}.ts` (using dynamic port from `playwright.config.ts`, never hardcoded `3000`, and zero `page.route` mocking of `/api/campaigns/*/guide*`). Seed a unique campaign with 2 chapters (DM active member + second user active player) and run 7 deterministic scenarios covering:
  1. Author from scratch on an empty chapter (add Read aloud + DM notes, reload, verify order and `data-kind`).
  2. Edit, keyboard reorder (`Move up` via focus + `Enter`), modal delete + reload + `GET /api/campaigns/C/guide` contract check.
  3. Dirty guard on chapter change (`Keep editing` vs `Discard changes`) + clean open editor switching with no dialog.
  4. `beforeunload` dialog while dirty (dismiss and stay) and none after Save or Cancel.
  5. Push edited text to players (edit saved read-aloud section, Save, Push, verify scene message reflects new text).
  6. Client-side 5001-char validation (red counter, no PUT fired) + real server `404 Chapter not found` (delete chapter 2 via `PATCH` in another request context, attempt Save, assert alert and preserved draft).
  7. Non-DM player redirect from `/campaigns/C/guide` to `/campaigns/C`.
- Proposal element addressed: required real-API E2E acceptance criterion.
- Requirements and testability: functional — pins real client/API/MongoDB round-trip and role gating end to end; non-functional (reliability) — isolated campaigns per test, Playwright auto-wait assertions only, no fixed sleeps. Spec: "Real-API end-to-end guide editing workflow".

## Risks / Trade-offs

- Updating `ChapterGuide.test.tsx` delete tests from inline Confirm/Cancel to modal `ConfirmDialog`: minor test refactor, keeps coverage strict and aligns with repo's modal confirmation pattern (`useConfirmDialog`).
- Tracking `dirtyKeys` across multiple simultaneous inline editors: each `GuideSectionBlock` reports `onDirtyChange(section.id, dirty)` and cleans up on unmount so stale keys cannot keep the guard active after closing or deleting a section.
- See proposal for additional risks (capture-phase link filtering, App Router Back/Forward gap, E2E determinism).

## Rollback / Mitigation

- Trigger: regression in Chapter Guide viewing, map upload, inline editing, or E2E stability.
- Steps: revert the PR; no schema, API, or database migration is involved, so stored `campaignGuides` documents remain untouched and readable.
- Verification after rollback: run `npx jest tests/unit/components/ChapterGuide.test.tsx tests/unit/components/SectionEditor.test.tsx` and verify `/campaigns/[id]/guide` loads and pushes sections normally.

## Operational Blocking Policy

- If CI checks (including quality gates, lint, build, and coverage) fail: fix in code and re-run locally; never lower thresholds, skip checks, or disable hooks.
- If security checks fail: fix the finding (keeping `// nosemgrep` only where already justified on existing fetch patterns); do not waive without explicit user approval.
- If required reviews are blocked/stale: re-request review; notify the user after one iteration.
- Escalation path and timeout: after two fix iterations in the PR triage loop, stop and escalate to the user.

## Open Questions

- None.
