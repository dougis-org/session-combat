## GitHub Issues

#854

## Why

- Problem statement: The Chapter Guide page (`/campaigns/[id]/guide`, `lib/components/ChapterGuide/ChapterGuide.tsx`) is read-and-push only. DMs cannot fix typos in template-derived text, add their own notes, or author guides for campaigns that did not come from a template.
- Why now / impact: The write API (`PUT /api/campaigns/[id]/guide/[chapterId]`, capability "DM-only chapter guide write API") is already on `main` with validation and repo support, so the UI is the only missing piece. Without it the write API has no consumer.
- Current vs desired behavior: Today a chapter with no sections shows a static "No guide content is available" note and sections are immutable. Desired: a per-chapter edit mode (add, edit, delete, reorder sections) with explicit Save, client validation that mirrors the server, and protection against losing or pushing half-edited text.
- Constraints, assumptions, edge cases:
  - UI-only: no change to `lib/types.ts`, `lib/utils/campaignGuide.ts`, storage or API routes. The UI never calls `DELETE`; deleting the last section then Save sends `PUT { sections: [] }`.
  - Concurrency is last-writer-wins per chapter (no 409/version). Accepted.
  - Push sends saved text only; push is disabled while the draft is dirty.
  - The repository is public: tests and fixtures use synthetic placeholder text only.
  - Browser Back/Forward cannot be intercepted by the App Router; this gap is accepted (decision from exploration).
  - `crypto.randomUUID` is unavailable on insecure origins, so id generation needs a fallback.
  - A chapter can be removed from the campaign while editing; Save then returns `404 Chapter not found` and the draft must be kept.
  - Assumption: `jest-axe` may not be a dev dependency; if absent, accessibility is asserted via roles/labels.

## Scope

### In Scope

- Per-chapter edit mode in `ChapterGuide`: add, edit (kind, title, text), delete (with confirm), reorder (up/down buttons), explicit Save and Cancel.
- Empty-state authoring: `Add section` for chapters with no sections and for campaigns whose guide is `{ chapters: [] }`.
- Pure draft utilities (`lib/utils/campaignGuideDraft.ts`) with validation messages equal to the server's, driven by `CHAPTER_SECTION_LIMITS`.
- Save client (`lib/utils/guideClient.ts`) wrapping `PUT`.
- Unsaved-changes guard: `beforeunload`, same-origin link-click capture, and an explicit discard dialog for chapter navigation.
- "Saved version" region shown beneath the editor in edit mode, **collapsible via `<details>`** (open by default), with Push disabled while the draft is dirty.
- Accessibility behaviour (labels, focus management, status announcements).
- Full test suite: pure unit, client unit, hook unit, RTL component tests, optional contract round-trip integration test, and the required 7-scenario Playwright spec against the real API.
- Delta to `openspec/specs/chapter-guide/spec.md` (new requirement "Chapter Guide editing UI").

### Out of Scope (non-goals)

- Any server, storage, schema or type change; use of `DELETE`.
- Editing chapter metadata (title, description, level range, location) or the chapter list.
- Drag-and-drop, bulk or cross-chapter reorder/move, undo/redo, autosave or draft persistence across reloads, rich text/markdown.
- Optimistic locking or merging concurrent edits; live preview of unsaved text.
- Interception of browser Back/Forward (documented gap, may be a follow-up).
- Importing adventure content (#847), backport (#855), research (#856).

## What Changes

- New `lib/utils/campaignGuideDraft.ts`: `DraftSection`, `toDraft`, `toPayload`, `createDraftSection`, `isDirty`, `validateDraft`, `moveSection`.
- New `lib/utils/guideClient.ts`: `saveChapterSections`.
- New `lib/hooks/useUnsavedChangesGuard.ts`.
- New `lib/components/ChapterGuide/ChapterGuideEditor.tsx`, `SectionEditorCard.tsx`, `FieldCounter.tsx`; shared `kindStyles.ts` (or exported `KIND_STYLES`).
- Modified `ChapterGuide.tsx` (edit session state, `Edit guide` / `Add section` entry points, guarded chapter navigation, collapsible Saved version region, save-success status) and `GuideSectionBlock.tsx` (`pushDisabled` prop with hint title).
- New tests: `tests/unit/utils/campaignGuideDraft.test.ts`, `tests/unit/utils/guideClient.test.ts`, `tests/unit/hooks/useUnsavedChangesGuard.test.tsx`, `tests/unit/components/ChapterGuideEditor.test.tsx`, extended `ChapterGuide.test.tsx`, `tests/e2e/campaign-guide-edit.spec.ts`.

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `chapter-guide` (`openspec/specs/chapter-guide/spec.md`): adds requirement "Chapter Guide editing UI" and modifies "Chapter Guide UI and scene push workflow" for the empty-state `Add section` entry point and push-disabled-while-dirty behaviour.

## Risks

- Risk: Lost edits through navigation the guard cannot see (Back/Forward). Impact: DM loses an unsaved draft. Mitigation: `beforeunload`, link capture, explicit chapter guard; gap documented and accepted.
- Risk: Document-level capture click listener bypasses `Link` semantics and misses programmatic navigation. Impact: some in-app navigations unguarded or behave slightly differently. Mitigation: only intercept plain primary-button same-origin `<a href>` clicks; e2e covers a real nav-tab click.
- Risk: Last-writer-wins overwrite from a second tab. Impact: stale tab overwrites newer content. Mitigation: accepted per #853; success response replaces local state so the saving tab shows what is stored.
- Risk: Chapter deleted while editing yields `404 Chapter not found`. Impact: save blocked. Mitigation: keep the draft and show the server message so text can be copied out.
- Risk: Page length with the Saved version region (up to 60 x 5000 chars duplicated). Impact: long scroll. Mitigation: region is a collapsible `<details>`.
- Risk: Focus-management and a11y behaviour is extensive and easy to regress. Mitigation: asserted explicitly in RTL tests.
- Risk: The 7-scenario e2e spec is the heaviest part and may be slow or flaky. Impact: CI time / flakiness. Mitigation: deterministic Playwright auto-wait, per-test isolated campaign, no fixed sleeps; kept as a required merge gate by decision.
- Risk: `crypto.randomUUID` missing on insecure origins. Mitigation: tested random-id fallback.

## Open Questions

- No unresolved ambiguity remains. Decisions taken in exploration: the Saved version region is collapsible; Back/Forward interception is deferred; the full 7-scenario e2e suite is required.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
