## GitHub Issues

#854

## Why

- Problem statement: Issue #956 shipped inline per-section editing for the DM Chapter Guide (`ChapterGuide.tsx`, `GuideSectionBlock.tsx`, `SectionEditor.tsx`), covering core add/edit/delete/reorder functionality and preserving Chapter Maps (`imageUrl`) and ASCII maps. However, several safety, UX, accessibility, and verification requirements from #854 remain missing: there is no live character/section count feedback while typing, no `beforeunload` or in-app link-click guard to protect unsaved inline edits, no modal confirmation for destructive delete or dirty cancel/chapter-switch actions, no screen-reader status announcements or focus-to-first-invalid-field handling, no `AbortController` teardown on in-flight saves, and no real-API Playwright E2E test suite verifying the editing workflow end to end.
- Why now / impact: Without unsaved-change guards, a DM who clicks a campaign navigation tab, reloads the page, or hits Cancel mid-edit loses unsaved notes silently. Without live counters and focus management, editing near the 200/5000-character limits is error-prone and less accessible. Without a real-API Playwright E2E suite, regressions in the client-server guide editing contract or non-DM access control can slip past mocked unit tests.
- Current vs desired behavior:
  - Current: `SectionEditor` validates only on Save with no character counters or live over-limit feedback; `Cancel` discards dirty edits immediately without confirmation; `ChapterGuide` hard-disables chapter navigation (`navLocked`) whenever any editor is open (even if clean) and has no `beforeunload` or link-click guard; `GuideSectionBlock` uses inline text buttons for delete confirmation; `saveSections` updates local state from the client array without an `AbortController`; no `role="status"` announcements exist for save/reorder/delete; no Playwright E2E spec exists for guide editing.
  - Desired: Keep #956's simpler inline per-section editing model (preserving Chapter Maps and ASCII maps), and layer on #854's UX, safety, accessibility, and E2E verification: live `FieldCounter` (`{len} / 200`, `{len} / 5000`) and `{n} / 60 sections` counters with live over-limit errors (keeping the shorter, user-friendly validation messages); `useUnsavedChangesGuard` (`beforeunload` + capture-phase same-origin link clicks) plus dirty-aware chapter switching and dirty `Cancel` confirmation via `useConfirmDialog`; modal `useConfirmDialog` for section deletion; `AbortController` + response-driven `guideMap` updates in `saveSections`; `role="status"` live announcements and focus management (first invalid field, post-move, post-delete); and a required real-API Playwright spec `tests/e2e/campaign-guide-edit.spec.ts`.
- Constraints, assumptions, edge cases:
  - No API, storage, schema, or `lib/types.ts` / `lib/utils/campaignGuide.ts` changes. Limits are imported from `CHAPTER_SECTION_LIMITS`, never hardcoded literals.
  - Inline editing already replaces only the block being edited, so unsaved text cannot be pushed and other saved sections remain pushable; #854's chapter-level batch mode, `Saved version` duplicate region, and `pushDisabled` prop are intentionally omitted.
  - Browser Back/Forward navigation cannot be intercepted in Next.js App Router (documented gap, mitigated by `beforeunload`, link-click capture, and chapter-nav confirmation).
  - Multiple `GuideSectionBlock` instances can technically be open at once; dirty state is tracked across all open editors (including the bottom Add editor).
  - Switching chapters while an editor is open and clean closes the clean editor without prompting.
  - All E2E fixtures and test data use synthetic placeholder text only (public repo).

## Scope

### In Scope

- New `lib/components/ChapterGuide/FieldCounter.tsx` rendering `{count} / {max}` (red when over limit, no `aria-live`, linked via `aria-describedby`).
- Enhanced `lib/components/ChapterGuide/SectionEditor.tsx`: live title (`200`) and text (`5000`) counters, live over-limit validation with `aria-invalid` and `aria-describedby`, shorter user-friendly error messages (`Text is required.`, `Title must be at most 200 characters.`, `Text must be at most 5000 characters.`), no `maxLength` attribute (avoids silent paste truncation), focus moved to the first invalid field on Save, and `onDirtyChange` callback reporting whether the draft differs from initial values.
- New `lib/hooks/useUnsavedChangesGuard.ts`: registers `beforeunload` and capture-phase same-origin `<a href>` click interception while dirty (ignoring modified clicks, `target="_blank"`, `download`, and pure `#hash` links), invoking `onBlockedNavigation(proceed)`.
- Dirty-aware navigation and confirmations in `lib/components/ChapterGuide/ChapterGuide.tsx` using `useConfirmDialog`:
  - Dirty `Cancel` in an inline editor prompts `Discard unsaved changes?` (`Discard changes` / `Keep editing`); clean `Cancel` closes immediately.
  - Chapter switching (`Previous chapter`, `Next chapter`, `<select aria-label="Chapter">`) switches immediately when clean and opens `Discard unsaved changes?` when dirty (replacing hard `navLocked` disable).
  - Same-origin link clicks while dirty open the same discard dialog and proceed via `router.push` on confirm.
  - Section deletion switches from inline confirm buttons to `useConfirmDialog` (`Delete section?` / `Delete section` / `Keep section`).
- Save resilience & accessibility in `ChapterGuide.tsx` and `GuideSectionBlock.tsx`:
  - `saveSections` uses an `AbortController` (aborted on unmount, ignoring `AbortError` and avoiding post-unmount state updates) and updates `guideMap` from the `200` response's `sections` (removing the key when `[]`).
  - `{n} / 60 sections` counter beside `Add section`.
  - Visually hidden `role="status"` live region announcing `Chapter guide saved`, `Section moved to position {m} of {total}`, and `Section deleted, {total} remaining`.
  - Focus tracking after reorder (same move button, or opposite move button when at boundary) and after delete (next section's Edit button, else previous, else `Add section`).
- Unit/component tests for `FieldCounter`, `useUnsavedChangesGuard`, updated `SectionEditor`, and updated `ChapterGuide` / `GuideSectionBlock`.
- Real-API Playwright E2E spec `tests/e2e/campaign-guide-edit.spec.ts` (no `page.route` mocking of `/api/campaigns/*/guide*`).

### Out of Scope (non-goals)

- Chapter-level batch edit mode (`ChapterGuideEditor`, `campaignGuideDraft.ts`, `Saved version` duplicate panel, `pushDisabled` prop) — intentionally superseded by #956's inline editor.
- Any server, API, storage, schema, or `lib/types.ts` / `lib/utils/campaignGuide.ts` changes.
- Editing chapter metadata (`title`, `description`, `levelRange`, `location`) or chapter list.
- Drag-and-drop reordering, undo/redo, autosave/localStorage persistence, rich text/markdown, or optimistic locking / concurrent merge.
- Intercepting browser Back/Forward navigation.

## What Changes

- New `lib/components/ChapterGuide/FieldCounter.tsx`
- New `lib/hooks/useUnsavedChangesGuard.ts`
- Modified `lib/components/ChapterGuide/SectionEditor.tsx`
- Modified `lib/components/ChapterGuide/GuideSectionBlock.tsx`
- Modified `lib/components/ChapterGuide/ChapterGuide.tsx`
- New unit tests: `tests/unit/hooks/useUnsavedChangesGuard.test.tsx`, `tests/unit/components/FieldCounter.test.tsx`
- Updated unit tests: `tests/unit/components/SectionEditor.test.tsx`, `tests/unit/components/ChapterGuide.test.tsx`
- New real-API E2E test: `tests/e2e/campaign-guide-edit.spec.ts`

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `chapter-guide` (`openspec/specs/chapter-guide/spec.md`): enhances the inline DM editing UI with live character/section counters, modal confirmations for delete and unsaved-change discard, `beforeunload` and same-origin link guards, `AbortController` save teardown with response-driven state updates, screen-reader status announcements and focus management, and a real-API Playwright E2E contract.

## Risks

- Switching delete confirmation from inline buttons to `useConfirmDialog` and adding dirty-Cancel confirmation changes existing DOM expectations in `tests/unit/components/ChapterGuide.test.tsx`: mitigated by updating those test cases to assert the modal dialog flow while keeping all other regression tests intact.
- Capture-phase document click interception in `useUnsavedChangesGuard` could interfere with non-navigation links (e.g. map full-size `target="_blank"` links or `#hash` anchors): mitigated by explicitly ignoring `target="_blank"`, `download`, modifier keys, non-primary buttons, cross-origin URLs, and pure hash changes, with dedicated hook unit tests.
- Real-API Playwright E2E tests can be flaky if they rely on fixed sleeps or shared campaign state: mitigated by using the repo's `tests/e2e/helpers/{actions,db,isolation}.ts` helpers for unique per-test campaigns, dynamic port resolution, and Playwright auto-waiting assertions.
- Lost edits via browser Back/Forward remain possible because Next.js App Router does not support intercepting popstate: accepted and documented gap, mitigated by `beforeunload`, link-click capture, and chapter-nav confirmation.

## Open Questions

- None. All design choices (keep inline editing from #956, prompt on dirty Cancel, switch delete confirmation to `useConfirmDialog` modal, keep shorter user-friendly validation strings) were explicitly confirmed during exploration.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
