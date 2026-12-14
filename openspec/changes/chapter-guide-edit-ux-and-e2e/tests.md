---
name: tests
description: Tests for chapter-guide-edit-ux-and-e2e
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Over-length title or text is rejected client-side): `FieldCounter` renders `{count} / {max}` in neutral styling at or below `max` and omits `aria-live`
- [ ] T2 (task 1, scenario: Over-length title or text is rejected client-side): `FieldCounter` switches to red styling when `count > max`
- [ ] T3 (task 2, scenario: Over-length title or text is rejected client-side): `SectionEditor` renders live title (`{len} / 200`) and text (`{len} / 5000`) counters linked via `aria-describedby`, with no HTML `maxLength` truncation
- [ ] T4 (task 2, scenario: Over-length title or text is rejected client-side): typing/pasting >200 title chars or >5000 text chars immediately shows the red counter, inline alert (`Title must be at most 200 characters.` / `Text must be at most 5000 characters.`), and `aria-invalid="true"`
- [ ] T5 (task 2, scenario: Blank text is rejected client-side): clicking Save with whitespace-only text shows `Text is required.`, sets `aria-invalid="true"`, focuses the text field, and does not call `onSave`
- [ ] T6 (task 2, scenario: Focus management after invalid save, move, and delete): clicking Save when both title and text are invalid focuses the title input (first invalid field)
- [ ] T7 (task 2, scenario: Clean open editor navigates without prompting): `SectionEditor` reports `onDirtyChange(false)` initially and `onDirtyChange(true)` when modified, resetting to `false` if reverted to initial values or unmounted
- [ ] T8 (task 2, scenario: Dirty Cancel prompts before discarding): `SectionEditor` passes `isDirty` to `onCancel(isDirty)` (`false` when untouched, `true` when modified)
- [ ] T9 (task 3, scenario: beforeunload and same-origin link interception while dirty): `useUnsavedChangesGuard` registers `beforeunload` only when `dirty=true`, calls `preventDefault()` and sets `returnValue = ''`, and removes it when `dirty` becomes `false` or on unmount
- [ ] T10 (task 3, scenario: beforeunload and same-origin link interception while dirty): primary click on a same-origin `<a href>` while dirty calls `preventDefault()` + `stopPropagation()`, invokes `onBlockedNavigation`, and calling `proceed()` calls `router.push(href)`
- [ ] T11 (task 3, scenario: beforeunload and same-origin link interception while dirty): modified clicks (`ctrlKey`/`metaKey`/`shiftKey`/`altKey`) and non-primary mouse buttons are not intercepted
- [ ] T12 (task 3, scenario: beforeunload and same-origin link interception while dirty): `target="_blank"`, `download`, cross-origin URLs, and same-document `#hash`-only links are not intercepted
- [ ] T13 (task 3, scenario: beforeunload and same-origin link interception while dirty): link clicks are not intercepted when `dirty=false`
- [ ] T14 (task 4, scenario: Dirty chapter navigation prompts before switching): with unsaved edits in an inline editor, clicking `Previous chapter`, `Next chapter`, or changing `<select aria-label="Chapter">` opens `Discard unsaved changes?` and keeps the current chapter
- [ ] T15 (task 4, scenario: Dirty chapter navigation prompts before switching): choosing `Keep editing` preserves the chapter and unsaved text; choosing `Discard changes` drops the draft and switches chapters
- [ ] T16 (task 4, scenario: Clean open editor navigates without prompting): opening an inline editor without editing allows switching chapters immediately with no dialog
- [ ] T17 (task 4, scenario: Dirty Cancel prompts before discarding): clicking `Cancel` on a dirty inline editor opens `Discard unsaved changes?`; `Keep editing` keeps the editor open and `Discard changes` closes it without a PUT
- [ ] T18 (task 4, scenario: Clean open editor navigates without prompting): clicking `Cancel` on a clean inline editor closes it immediately with no dialog
- [ ] T19 (task 4, scenario: beforeunload and same-origin link interception while dirty): clicking a same-origin link outside the editor while dirty opens `Discard unsaved changes?` and navigates via `router.push` only on confirm
- [ ] T20 (task 4, scenario: Confirm delete): clicking `Delete` opens the `Delete section?` modal (`Delete section` / `Keep section`); confirming sends PUT without that section and removes it
- [ ] T21 (task 4, scenario: Declining delete): clicking `Keep section` or pressing Escape closes the modal without sending a PUT and keeps the section
- [ ] T22 (task 5, scenario: Controls disabled during save): `saveSections` updates `guideMap` from the `200` response `sections` and deletes the chapter key when `sections` is `[]`
- [ ] T23 (task 5, scenario: In-flight save is aborted cleanly on unmount): unmounting `ChapterGuide` while a PUT is in flight aborts the `AbortController` signal and causes no state update or console error
- [ ] T24 (task 5, scenario: Status announcements on save, reorder, and delete): `{n} / 60 sections` renders beside `Add section`, and `role="status"` announces `Chapter guide saved`, `Section moved to position {m} of {total}`, and `Section deleted, {total} remaining`
- [ ] T25 (task 5, scenario: Focus management after invalid save, move, and delete): after moving a text section up/down, focus remains on the moved section's same move button (or switches to the opposite move button when reaching a boundary)
- [ ] T26 (task 5, scenario: Focus management after invalid save, move, and delete): after confirming delete, focus moves to the next section's `Edit` button, else the previous section's `Edit` button, else `Add section`
- [ ] T27 (task 5, scenario: Server rejects the save): failed PUT (`400`/`404`/`500`/network error) surfaces the message verbatim (or generic fallback), keeps the editor open with draft preserved, and succeeds on retry
- [ ] T28 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — author from scratch on empty chapter (Add `Read aloud` + `DM notes`, Save, reload, verify order and `data-kind`)
- [ ] T29 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — edit text, keyboard reorder (`Move up` via focus + `Enter`), modal delete (`Delete section`), reload, assert DOM and `GET /api/campaigns/C/guide` match
- [ ] T30 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — dirty chapter-change guard (`Keep editing` preserves text/chapter; `Discard changes` switches and leaves server unchanged; clean open editor switches with no dialog)
- [ ] T31 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — `beforeunload` dialog fires when dirty and navigating/reloading (dismissed to stay), and does not fire after Save or Cancel
- [ ] T32 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — edit a saved `read-aloud` section, Save, click `Push to players`, verify scene feed receives the updated saved text
- [ ] T33 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — 5001-char text shows red counter and sends no PUT; deleting chapter 2 via `PATCH` in another context then saving chapter 2 shows `Chapter not found` alert and keeps the draft
- [ ] T34 (task 6, scenario: Real-API persistence, guards, error handling, and role redirect): E2E — active player navigating to `/campaigns/C/guide` is redirected to `/campaigns/C`
