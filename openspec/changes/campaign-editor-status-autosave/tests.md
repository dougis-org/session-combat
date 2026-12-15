---
name: tests
description: Tests for campaign-editor-status-autosave (#959)
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in `specs/campaign-model/spec.md`.

## Test Cases

### Task 1.1 — Status pill selector & placement (`tests/unit/components/CampaignEditor.test.tsx`)

- [x] T1.1 (task 1.1, scenario: Status selector renders at the top with current value pressed): Renders `role="group"` (`aria-label="Campaign status"`) with all 4 status buttons (`Planning`, `Active`, `On Hold`, `Completed`), places it in DOM order after the Module input and before the Chapters accordion button, and sets `aria-pressed="true"` only on the campaign's current status (with matching `statusBadgeClass` colour).
- [x] T1.2 (task 1.1, scenario: Clicking a status pill in Create mode selects it for submission): In Create mode (`isNew={true}`), clicking each status pill updates `aria-pressed` without calling `onSave` immediately, and clicking `Create Campaign` calls `onSave` with the selected status.
- [x] T1.3 (task 1.1, scenario: Status pills are keyboard accessible and disabled while saving in Create mode): While Create-mode `onSave` promise is pending, all four status buttons are disabled.

### Task 1.2 — Create vs Edit shell split (`tests/unit/components/CampaignEditor.test.tsx`)

- [x] T2.1 (task 1.2, scenario: Clicking a status pill in Edit mode saves immediately): In Edit mode (`isNew={false}`), renders the `Edit Campaign` heading and a `Done` button, and does NOT render `Save Campaign` or `Cancel` buttons.
- [x] T2.2 (task 1.2, scenario: Clicking a status pill in Create mode selects it for submission): In Create mode (`isNew={true}`), renders `Create Campaign` and `Cancel` buttons and does NOT render `Done`.

### Task 1.3 — Edit-mode auto-save engine (`tests/unit/components/CampaignEditor.test.tsx`)

- [x] T3.1 (task 1.3, scenario: Clicking a status pill in Edit mode saves immediately): Clicking a status pill in Edit mode calls `onSave` immediately with the updated status and displays `Saving…` then `Saved` in the live status indicator.
- [x] T3.2 (task 1.3, scenario: Chapter mutations in Edit mode save immediately): Adding a chapter, removing a chapter, reordering chapters, and setting/clearing the active chapter in Edit mode each call `onSave` immediately with the updated `chapters` and sanitized `currentChapterId`.
- [x] T3.3 (task 1.3, scenario: Text field edits in Edit mode debounce and flush on blur): Typing into Campaign Name, Module / Adventure, a chapter title, or DM Notes does not call `onSave` before 500ms, calls `onSave` once after 500ms, and flushes immediately on blur if dirty.
- [x] T3.4 (task 1.3, scenario: Clicking Done flushes pending valid text edits before closing): Editing DM Notes and clicking `Done` before the 500ms debounce expires flushes `onSave` immediately and calls `onCancel` (close) only after `onSave` resolves.
- [x] T3.5 (task 1.3, scenario: Clearing Campaign Name blocks auto-save and displays validation error): Clearing Campaign Name to whitespace in Edit mode does not call `onSave`, renders `Campaign name is required`, and prevents `Done` from closing until a non-empty name is entered.
- [x] T3.6 (task 1.3, scenario: Failed auto-save shows inline error with Retry and keeps editor open): When `onSave` rejects in Edit mode, renders an error indicator and `Retry` button, keeps the editor open, and clicking `Retry` re-invokes `onSave` with the latest valid snapshot.
- [x] T3.7 (task 1.3, scenario: Serialized latest-wins queue prevents out-of-order overwrites): Making a second edit while a first `onSave` promise is still pending waits until the first settles and then sends a single follow-up `onSave` with the newest snapshot (at most one request in flight at a time).

### Task 2.1 — Parent in-place update (`tests/unit/components/CampaignsPage.test.tsx`)

- [x] T4.1 (task 2.1, scenario: Clicking a status pill in Edit mode saves immediately): Clicking `Active` in Edit mode on a `planning` campaign sends `PATCH /api/campaigns/[id]`, keeps `CampaignEditor` open, and updates the campaign card in place (moving it into the Active Campaigns section) without calling `GET /api/campaigns`.
- [x] T4.2 (task 2.1, scenario: Failed auto-save shows inline error with Retry and keeps editor open): When `PATCH /api/campaigns/[id]` returns an error response, `CampaignEditor` stays open and surfaces the inline error + `Retry` button.
- [x] T4.3 (task 2.1, scenario: Clicking a status pill in Create mode selects it for submission): Creating a new campaign via `New Campaign` -> `Create Campaign` sends `POST /api/campaigns`, refreshes the list, and closes `CampaignEditor`.
