## Context

- `ChapterGuide.tsx` (client component) loads `GET /api/campaigns/[id]` and `GET /api/campaigns/[id]/guide`, keeps `guideMap: Map<chapterId, ChapterSection[]>`, and renders `GuideSectionBlock`s. It already has load `AbortController` teardown, 404 redirect, `retryCount`, `Make current chapter`, and keyed blocks.
- Write API is already on `main`: `PUT /api/campaigns/[id]/guide/[chapterId]` (full replacement, returns stored `{ chapterId, sections }`); validation in `lib/utils/campaignGuide.ts` (`CHAPTER_SECTION_LIMITS`, imports only `zod` and types, client-safe).
- Reused UI building blocks: `useConfirmDialog` / `ConfirmDialog` (focus-trapped `Modal`), `KIND_STYLES` in `GuideSectionBlock`.
- E2E infrastructure: `tests/e2e/fixtures.ts`, `helpers/{actions,db,isolation}.ts`, global setup/teardown, `playwright.config.ts` (`getDirectoryBasePort`).
- Capability touched: `chapter-guide`.

## Goals / Non-Goals

- Goals: keep new logic in pure, separately testable modules; keep `ChapterGuide.tsx` the single owner of `guideMap` and the edit session; make every edit-mode behaviour observable by unit and e2e tests.
- Non-goals: see proposal.

## Decisions

### Decision 1: Pure draft module separate from React

- Chosen: `lib/utils/campaignGuideDraft.ts` exporting `DraftSection` (title `''` when absent), `toDraft`, `toPayload` (blank title after trim omitted, text untrimmed), `createDraftSection` (`crypto.randomUUID` with Math.random fallback), `isDirty` (compares `toPayload(draft)` to saved by id, kind, title with absent == `''`, text, order), `validateDraft` (messages identical to server, limits from `CHAPTER_SECTION_LIMITS`, keyed by section id), `moveSection` (no-op at boundaries). Alternative: validate with `chapterSectionsSchema` directly on the client; rejected because zod issue paths/messages are prefixed and field-level mapping plus whitespace handling is simpler and cheaper to test explicitly. A parity unit test asserts messages equal the schema's strings.
- Proposal element addressed: client validation mirroring server; dirty detection; id generation fallback.
- Requirements and testability: Functional: FR validation parity, dirty detection. Non-functional: no React/DOM dependency. Spec scenarios: "Counters and client validation parity", "Add section and section limit", "Reorder sections". Unit tests in `campaignGuideDraft.test.ts`.

### Decision 2: Edit session state lives in `ChapterGuide`; editor is controlled

- Chosen: `type EditSession = { chapterId; draft; saveState: 'idle'|'saving'; saveError: string|null; attemptedSave: boolean }`, `edit: EditSession | null` in `ChapterGuide`. `saved` is derived from `guideMap`; `dirty = edit !== null && isDirty(edit.draft, saved)`. `ChapterGuideEditor` is presentational with `onChange(draft)`, so chapter navigation, the dirty guard and Push gating all read one source of truth. Alternative: editor owns its draft with `useReducer`; rejected because the guards and Saved version region need `dirty` in the parent.
- Proposal element addressed: per-chapter edit mode; push disabled while dirty; unsaved guard.
- Requirements and testability: Functional: enter/leave edit mode, save, cancel. Non-functional: unmount safety (abort save, no state updates afterwards, same discipline as the load effect). Spec scenarios: "Enter and leave edit mode", "Save succeeds", "Save fails and can be retried", "Save in flight disables editing".

### Decision 3: Save client returns a discriminated result

- Chosen: `saveChapterSections(campaignId, chapterId, sections, signal?)` in `lib/utils/guideClient.ts` returning `{ ok: true, sections } | { ok: false, status, error }`; server `error` string passed through verbatim, else `Failed to save chapter guide. Please try again.`; network error -> status 0 with the fallback; `AbortError` rethrown and ignored by the caller; ids URL-encoded; `// nosemgrep` marker kept. On success `guideMap` is updated from the **response** sections (key deleted when `[]`). Alternative: throw on non-OK; rejected as it makes the verbatim-message contract harder to test.
- Proposal element addressed: save through the write API, error handling, empty save via `PUT []`.
- Requirements and testability: Functional: UI never calls `DELETE`. Spec scenarios: "Save succeeds", "Save fails and can be retried". `guideClient.test.ts`; e2e scenarios 1, 2, 6.

### Decision 4: Layered unsaved-changes guard

- Chosen: `useUnsavedChangesGuard(dirty, { onBlockedNavigation })` registers (while dirty only) a `beforeunload` listener and a capture-phase `click` listener on `document` that intercepts only primary-button, no-modifier clicks on same-origin `<a href>` (not `target=_blank`, not `download`, not hash-only), calls `preventDefault` + `stopPropagation`, and invokes `onBlockedNavigation(() => router.push(href))`. In-page chapter navigation (`Previous chapter`, `Next chapter`, `Chapter` select) goes through `requestSelectChapter`, which opens the shared discard dialog (`Discard unsaved changes?`, `Discard changes` / `Keep editing`, `variant: 'danger'`) when dirty. A clean edit session never prompts. Alternatives: `popstate` sentinel history entry for Back/Forward; deferred by decision (no supported App Router hook). Next `<Link>` interception via wrapper component; rejected as it would require changing every nav link.
- Proposal element addressed: never lose half-edited text; documented Back/Forward gap.
- Requirements and testability: Functional: guard on three chapter-nav controls, links, unload. Non-functional: listeners removed when clean and on unmount. Spec scenarios: "Chapter navigation is guarded while dirty", "Reload and link navigation are guarded while dirty". `useUnsavedChangesGuard.test.tsx`; e2e scenarios 3, 4.

### Decision 5: Push gating via `pushDisabled`, Saved version is a collapsible region

- Chosen: `GuideSectionBlock` gains optional `pushDisabled`; when true the Push/Resend/Retry button is `disabled` with `title="Save or cancel your edits before pushing"` (cooldown timer teardown unchanged). In edit mode, saved blocks render inside `<details open>` with `<summary>Saved version (Push sends this text)</summary>` below the editor; omitted when the chapter has no saved sections. Collapsing keeps the region mounted so push state and cooldown timers are preserved; the buttons are still gated. `pushDisabled = dirty`. Alternative: hide the region entirely; rejected because push-disabled-while-dirty would be unobservable. Alternative: always-expanded region; rejected for page length (up to 60 x 5000 characters duplicated).
- Proposal element addressed: Push disabled while dirty; page length risk.
- Requirements and testability: Functional: pushes send saved text only. Spec scenarios: "Push is disabled while edits are unsaved", "Saved version region is collapsible". e2e scenario 5 asserts the posted message equals saved text.

### Decision 6: Section editor markup and accessibility contract

- Chosen: `ChapterGuideEditor` renders `<ol aria-label="Chapter sections">` of `SectionEditorCard`s; labels `Section {n} kind`, `Section {n} title (optional)`, `Section {n} text`, `Move section {n} up|down`, `Delete section {n}`; `FieldCounter` renders `{count} / {max}` (red when over, associated by `aria-describedby`, no `aria-live`); no `maxLength` attribute (would silently truncate pastes); inline errors `role="alert"` with `aria-invalid`. Focus rules and hidden `role="status"` announcements (`Section moved to position {m} of {total}`, `Section deleted, {total} remaining`, `Chapter guide saved`) per the issue. Native controls only (no drag-and-drop). `KIND_STYLES` moves to a shared `kindStyles.ts`. Test ids: `guide-editor`, `guide-editor-section` (+`data-section-id`), `guide-editor-save`, `guide-editor-cancel`, `guide-editor-add`.
- Proposal element addressed: add/edit/delete/reorder with accessibility behaviour.
- Requirements and testability: Non-functional: keyboard-only operation, colour not the only indicator. Spec scenarios: "Delete requires confirmation", "Reorder sections", "Focus management". RTL asserts roles, names, focus; axe only if `jest-axe` is already a dev dependency.

### Decision 7: Test strategy includes a mandatory real-API e2e spec

- Chosen: `tests/e2e/campaign-guide-edit.spec.ts` with seven tests (author from scratch; edit/reorder/delete persist and contract pin via `request.get`; dirty guard on chapter change; beforeunload; push disabled while dirty; save error and retry via chapter removed through `PATCH`; non-DM redirect). No `page.route` mocking of guide endpoints. Per-test campaign through the isolation helper, port from `getDirectoryBasePort`, no fixed sleeps, synthetic text only. Unit tests keep repo coverage thresholds; optional integration test pins the `toPayload(toDraft(...))` round trip through GET.
- Proposal element addressed: required full test suite.
- Requirements and testability: see `tests.md`.

## Traceability

- Proposal: per-chapter edit mode -> "Chapter Guide edit mode"; client validation -> "Draft validation mirrors the server"; delete/reorder -> "Delete and reorder sections"; save and errors -> "Save a chapter's sections"; unsaved guard -> "Unsaved-changes protection"; Saved version collapsible and push gating -> "Push is gated by saved content"; accessibility -> "Editor accessibility and focus management"; empty-state entry and non-DM redirect -> MODIFIED "Chapter Guide UI and scene push workflow".
- Design: Decision 1 -> "Draft validation mirrors the server", "Add section and section limit"; Decision 2 -> "Chapter Guide edit mode", "Save a chapter's sections"; Decision 3 -> "Save a chapter's sections"; Decision 4 -> "Unsaved-changes protection"; Decision 5 -> "Push is gated by saved content"; Decision 6 -> "Delete and reorder sections", "Editor accessibility and focus management"; Decision 7 -> all (see `tests.md`).
- Requirement -> Task(s): see `tasks.md` (each task group names the requirement it implements).

## Risks / Trade-offs

- See proposal. Additional: controlled textareas with 5000-character pastes re-render the whole draft on each keystroke; acceptable at 60 sections maximum, no virtualization. If profiling shows lag, memoize `SectionEditorCard` by section object identity (cards receive per-section props).
- The link-capture listener is global while dirty; it must ignore clicks inside the confirm dialog and any default-prevented events to avoid double handling.

## Rollback / Mitigation

- Trigger: regression in guide page or data-loss report. Steps: revert the change PR (UI-only, no flag, no migration). Stored data stays readable by the unchanged GET and the existing read-only page. Verify after rollback: `ChapterGuide.test.tsx` passes and the guide page renders saved sections.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: do not merge; fix the cause. The e2e spec passing in CI is a merge requirement. Coverage thresholds are not lowered.
- If security checks fail: block merge; fix findings (Verity findings are blocking, and waivers only with explicit human acceptance).
- If required reviews are blocked/stale: re-request review after addressing comments; escalate to the repository owner if blocked for more than 2 business days.
- Escalation path and timeout: repository owner; 2 business days.

## Open Questions

- None. `jest-axe` presence is checked at implementation time (explicit role/label assertions are the fallback).
