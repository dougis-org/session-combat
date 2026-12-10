---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs. All fixtures use synthetic placeholder text only.

## Test Cases

### Pure draft module — `tests/unit/utils/campaignGuideDraft.test.ts`

- [ ] T1 (task 1, scenario: Counters and client validation parity): `toDraft` maps absent title to `''`; `toPayload` round-trips and omits blank/whitespace titles, never `''`
- [ ] T2 (task 1, scenario: Blank text is rejected and blank title omitted): `toPayload` sends text untrimmed
- [ ] T3 (task 1, scenario: Counters and client validation parity): `validateDraft` title boundaries 200 valid / 201 invalid with message `title exceeds maximum length of 200 characters`
- [ ] T4 (task 1, scenario: Counters and client validation parity): text boundaries 5000 valid / 5001 invalid with `text exceeds maximum length of 5000 characters`
- [ ] T5 (task 1, scenario: Blank text is rejected and blank title omitted): empty and whitespace-only text yield `text must be a non-empty string`
- [ ] T6 (task 1, scenario: Add section and section limit): 60 sections valid, 61 yields list error `at most 60 sections are allowed`
- [ ] T7 (task 1, scenario: Counters and client validation parity): parity test — every client message equals the string produced by `chapterSectionsSchema` for the same input
- [ ] T8 (task 1, scenario: Reorder sections): `moveSection` swaps neighbours, no-op at both boundaries, does not mutate input
- [ ] T9 (task 1, scenario: Enter and leave edit mode): `isDirty` false for identical content, true for order, kind, title, text change; title absent equals `''`; `createDraftSection` ids unique, default kind `read-aloud`, fallback path when `crypto.randomUUID` is undefined

### Save client — `tests/unit/utils/guideClient.test.ts`

- [ ] T10 (task 2, scenario: Save succeeds): URL-encodes campaign and chapter ids; method `PUT`, JSON header, body `{ sections }`
- [ ] T11 (task 2, scenario: Save succeeds): `200` maps to `{ ok: true, sections }` using the response sections
- [ ] T12 (task 2, scenario: Save fails and can be retried): non-OK passes the server `error` string through verbatim (400, 404 both messages, 500)
- [ ] T13 (task 2, scenario: Save fails and can be retried): non-OK without a parseable body uses `Failed to save chapter guide. Please try again.`
- [ ] T14 (task 2, scenario: Save fails and can be retried): thrown network error maps to `{ ok: false, status: 0, error: fallback }`
- [ ] T15 (task 2, scenario: Save in flight disables editing): `AbortError` is rethrown and the signal is forwarded to `fetch`

### Unsaved-changes hook — `tests/unit/hooks/useUnsavedChangesGuard.test.tsx`

- [ ] T16 (task 3, scenario: Reload and link navigation are guarded while dirty): `beforeunload` registered only while dirty; handler calls `preventDefault` and sets `returnValue`
- [ ] T17 (task 3, scenario: Reload and link navigation are guarded while dirty): listeners removed when dirty becomes false and on unmount
- [ ] T18 (task 3, scenario: Reload and link navigation are guarded while dirty): plain primary same-origin `<a href>` click is prevented and calls `onBlockedNavigation`; `proceed` calls `router.push(href)`
- [ ] T19 (task 3, scenario: Reload and link navigation are guarded while dirty): ctrl/meta/shift/alt and non-primary clicks are ignored
- [ ] T20 (task 3, scenario: Reload and link navigation are guarded while dirty): `target="_blank"`, `download`, hash-only, and cross-origin links are ignored
- [ ] T21 (task 3, scenario: Chapter navigation is guarded while dirty): nothing is registered or intercepted while not dirty

### Push gating — `tests/unit/components/ChapterGuide.test.tsx` / GuideSectionBlock tests

- [ ] T22 (task 4, scenario: Push is disabled while edits are unsaved): `pushDisabled` disables Push/Resend/Retry and sets title `Save or cancel your edits before pushing`
- [ ] T23 (task 4, scenario: Push to players state transitions and resend cooldown): without `pushDisabled`, existing push, cooldown and unmount-teardown behaviour is unchanged

### Section card — `tests/unit/components/ChapterGuideEditor.test.tsx`

- [ ] T24 (task 5, scenario: Focus management): every control exposes its accessible name (`Section {n} kind`, `title (optional)`, `text`, move up/down, delete)
- [ ] T25 (task 5, scenario: Counters and client validation parity): counter reads `4990 / 5000`; over limit shows red counter, inline error, `aria-invalid`, `aria-describedby`
- [ ] T26 (task 5, scenario: Counters and client validation parity): textarea and title input have no `maxLength` attribute and accept over-limit paste
- [ ] T27 (task 5, scenario: Reorder sections): move up disabled at index 0, move down disabled at last
- [ ] T28 (task 5, scenario: Enter and leave edit mode): kind select changes kind among Read aloud / DM notes / Handout
- [ ] T29 (task 5, scenario: Blank text is rejected and blank title omitted): blank-text error shows after `attemptedSave` or touch, not before
- [ ] T30 (task 5, scenario: Focus management): `Enter` in textarea inserts newline and does not submit

### Editor — `tests/unit/components/ChapterGuideEditor.test.tsx`

- [ ] T31 (task 6, scenario: Add section and section limit): `Add section` appends a `read-aloud` section with unique id and focuses its title input; disabled at 60
- [ ] T32 (task 6, scenario: Delete requires confirmation): `Delete section 2` opens dialog; confirm removes from draft with no request; `Keep section` leaves draft unchanged
- [ ] T33 (task 6, scenario: Blank new section deletes without confirmation): blank brand-new section deletes with no dialog
- [ ] T34 (task 6, scenario: Reorder sections): move updates draft order, announces `Section moved to position {m} of {total}`
- [ ] T35 (task 6, scenario: Delete requires confirmation): delete announces `Section deleted, {total} remaining`
- [ ] T36 (task 6, scenario: Focus management): after confirmed delete focus goes to next section's kind select, else previous, else `Add section`
- [ ] T37 (task 6, scenario: Focus management): after move focus stays on the same direction button, or the other when disabled
- [ ] T38 (task 6, scenario: Focus management): after `Edit guide` focus is on first section's kind select
- [ ] T39 (task 6, scenario: Save fails and can be retried): failed save focuses the `role="alert"` save error
- [ ] T40 (task 6, scenario: Blank text is rejected and blank title omitted): invalid save focuses the first invalid field and sends no request

### Page wiring — `tests/unit/components/ChapterGuide.test.tsx`

- [ ] T41 (task 7, scenario: Enter and leave edit mode): `Edit guide` opens editor; clean `Cancel` exits with no prompt
- [ ] T42 (task 7, scenario: Empty-state authoring): empty chapter and `{ chapters: [] }` show `Add section`; pressing opens editor with one blank section; save sends `PUT /api/campaigns/C/guide/<chapterId>` and chapter renders in read mode
- [ ] T43 (task 7, scenario: Save succeeds): payload follows draft order; `Saving…` shown with fields, add/move/delete, chapter nav and `Cancel` disabled
- [ ] T44 (task 7, scenario: Save succeeds): on `200` read mode renders **response** sections, `Chapter guide saved` status announced, focus on `Edit guide`; `[]` response removes the chapter entry
- [ ] T45 (task 7, scenario: Save fails and can be retried): 400, 404 (chapter and campaign), 500 and network failure show verbatim message in `role="alert"`, keep draft and edit mode, no redirect; second `Save` re-sends and succeeds
- [ ] T46 (task 7, scenario: Save in flight disables editing): unmount during save aborts request; no state update or console error
- [ ] T47 (task 7, scenario: Chapter navigation is guarded while dirty): dirty + Previous/Next/select opens `Discard unsaved changes?`; chapter unchanged; select snaps back
- [ ] T48 (task 7, scenario: Chapter navigation is guarded while dirty): `Discard changes` drops edits and navigates; `Keep editing` and Escape keep both
- [ ] T49 (task 7, scenario: Chapter navigation is guarded while dirty): clean edit session and read mode navigate without a prompt
- [ ] T50 (task 7, scenario: Reload and link navigation are guarded while dirty): `beforeunload` registered while dirty, removed after Save, Cancel and discard
- [ ] T51 (task 7, scenario: Reload and link navigation are guarded while dirty): clicking a same-origin nav link while dirty opens the discard dialog; navigation only after confirm
- [ ] T52 (task 7, scenario: Enter and leave edit mode): dirty `Cancel` confirms, then discards the draft
- [ ] T53 (task 7, scenario: Push is disabled while edits are unsaved): dirty disables all Push buttons in the Saved version region; clean edit session, Save and Cancel re-enable them
- [ ] T54 (task 7, scenario: Saved version region is collapsible): region is a `<details>` open by default; collapsing keeps blocks mounted and push gated; omitted when no saved sections
- [ ] T55 (task 7, scenario: Chapter navigation, header, and active chapter update): `Make current chapter` works during edit mode without touching the draft
- [ ] T56 (task 7, scenario: Non-DM or 404 guide response redirects to campaign page): redirect on 404 unchanged and no `Edit guide`/`Add section` rendered
- [ ] T57 (task 7, scenario: Section kind rendering and empty chapter state): existing load, nav, make-current, push-state and cooldown-teardown cases pass unchanged
- [ ] T58 (task 7, scenario: Unmount safety and listener cleanup): load `AbortController` abort on unmount still holds with an edit session open

### Integration and accessibility

- [ ] T59 (task 8, scenario: Save succeeds): `toPayload(toDraft(guide copied from a template))` PUT then GET returns identical sections (client/server contract pin)
- [ ] T60 (task 9, scenario: Focus management): read and edit mode have no axe violations if `jest-axe` is present; otherwise roles/labels asserted explicitly

### End to end — `tests/e2e/campaign-guide-edit.spec.ts` (real API, test DB, no mocking of guide routes)

- [ ] E1 (task 10, scenario: Empty-state authoring): author from scratch — empty chapter, `Add section`, fill read-aloud, add DM notes, `Save`, `Chapter guide saved`, reload, both sections render in order with `data-kind`
- [ ] E2 (task 10, scenario: Delete requires confirmation): edit text, reorder via keyboard (`Move section 2 up` focus + Enter), delete via confirm dialog, Save, reload; final order/text/count match, and `GET /api/campaigns/C/guide` via `request.get` returns the same sections
- [ ] E3 (task 10, scenario: Chapter navigation is guarded while dirty): `Next chapter` with edits opens dialog; `Keep editing` retains text and chapter; `Discard changes` shows chapter 2 and reload shows chapter 1 unchanged on the server; clean session changes chapter with no dialog
- [ ] E4 (task 10, scenario: Reload and link navigation are guarded while dirty): `beforeunload` dialog (`dialog.type() === 'beforeunload'`) while dirty, none after Save or Cancel; a real campaign nav tab click opens the discard dialog
- [ ] E5 (task 10, scenario: Push is disabled while edits are unsaved): Push enabled when clean, disabled after typing, enabled after Save; pushing posts the saved text, not the unsaved text
- [ ] E6 (task 10, scenario: Save fails and can be retried): over-5000-character text fires no PUT (`waitForRequest` negative) with red counter; chapter 2 removed via `PATCH` in another request context, then saving chapter 2 shows `Chapter not found` alert with the draft kept
- [ ] E7 (task 10, scenario: Non-DM or 404 guide response redirects to campaign page): player context opening `/campaigns/C/guide` lands on `/campaigns/C` and never sees `Edit guide`
