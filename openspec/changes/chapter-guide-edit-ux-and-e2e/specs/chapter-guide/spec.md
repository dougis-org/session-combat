## ADDED Requirements

### Requirement: Unsaved changes guard for navigation, links, and cancel

The system SHALL track dirty state across open inline section editors, register `beforeunload` and capture-phase same-origin link interception while dirty, and prompt with a modal `ConfirmDialog` (`Discard unsaved changes?`) before discarding dirty edits on chapter navigation, same-origin link clicks, or inline `Cancel`, while allowing clean editors to close or switch chapters without prompting.

#### Scenario: Dirty chapter navigation prompts before switching

- **Given** a DM has unsaved text typed in an open inline `SectionEditor`
- **When** the DM clicks `Previous chapter`, `Next chapter`, or selects another chapter in `<select aria-label="Chapter">`
- **Then** the `Discard unsaved changes?` confirmation modal opens and the chapter does not change
- **And** choosing `Keep editing` preserves the chapter and unsaved text, while choosing `Discard changes` drops the draft and switches chapters

#### Scenario: Clean open editor navigates without prompting

- **Given** a DM opens an inline `SectionEditor` without modifying its fields
- **When** the DM switches chapters or clicks `Cancel`
- **Then** no confirmation dialog opens and the chapter switches or editor closes immediately

#### Scenario: Dirty Cancel prompts before discarding

- **Given** a DM has modified text in an open inline `SectionEditor`
- **When** the DM clicks `Cancel`
- **Then** the `Discard unsaved changes?` confirmation modal opens
- **And** choosing `Keep editing` keeps the editor open with the draft, while choosing `Discard changes` closes the editor without sending a request

#### Scenario: beforeunload and same-origin link interception while dirty

- **Given** a DM has unsaved edits in an open inline `SectionEditor`
- **When** a `beforeunload` event fires or the DM clicks a same-origin `<a href>` (primary button, no modifiers, not `target="_blank"`, not `download`, not a pure `#hash` change)
- **Then** `beforeunload` calls `preventDefault()` and sets `returnValue = ''`, and the link click opens `Discard unsaved changes?` and navigates via `router.push` only on confirm
- **And** after saving, discarding, or unmounting, both listeners are removed

### Requirement: Accessibility status announcements and focus management

The system SHALL provide a visually hidden `role="status"` live region announcing save, reorder, and delete outcomes, render a `{n} / 60 sections` counter beside `Add section`, and manage keyboard focus after invalid save, reorder, and delete operations.

#### Scenario: Status announcements on save, reorder, and delete

- **Given** a DM is viewing `/campaigns/C/guide`
- **When** a section add/edit succeeds, a text section moves, or a section is deleted
- **Then** the `role="status"` region announces `Chapter guide saved`, `Section moved to position {m} of {total}`, or `Section deleted, {total} remaining` respectively

#### Scenario: Focus management after invalid save, move, and delete

- **Given** a DM operates the guide using keyboard controls
- **When** Save is pressed with an invalid field, or a section is moved, or a section is deleted
- **Then** invalid Save focuses the first invalid field; Move keeps focus on the moved section's same move button (or the opposite move button at a boundary); Delete focuses the next section's `Edit` button, else previous, else `Add section`

### Requirement: Real-API end-to-end guide editing workflow

The system SHALL verify DM guide authoring, editing, keyboard reordering, modal deletion, dirty-navigation and `beforeunload` guards, pushed-text updates, client and real-server validation errors, and non-DM redirection in `tests/e2e/campaign-guide-edit.spec.ts` against the real Next.js API and test database without route mocking.

#### Scenario: Real-API persistence, guards, error handling, and role redirect

- **Given** a seeded campaign with two chapters, an active DM, and an active player running against the real test server and database
- **When** the Playwright suite executes `tests/e2e/campaign-guide-edit.spec.ts` without mocking `/api/campaigns/*/guide*`
- **Then** added/edited/reordered/deleted sections persist across reload and match `GET /api/campaigns/C/guide`, dirty chapter switches and `beforeunload` prompt appropriately, pushing an edited section sends the saved text, 5001-char text blocks client-side while a deleted chapter surfaces `404 Chapter not found`, and the player is redirected to `/campaigns/C`

## MODIFIED Requirements

### Requirement: Editor enforces section limits before saving

The system SHALL validate the editor against `CHAPTER_SECTION_LIMITS` (non-blank text, title <= 200, text <= 5000 characters), render live `FieldCounter` counts (`{len} / 200`, `{len} / 5000`) linked via `aria-describedby` without `aria-live`, show live over-limit inline alerts with `aria-invalid="true"` without truncating via `maxLength`, and block Save while focusing the first invalid field.

#### Scenario: Blank text is rejected client-side

- **Given** the editor open with whitespace-only text
- **When** the DM clicks Save
- **Then** an alert states `Text is required.`, the text field gets `aria-invalid="true"` and receives focus, and no PUT is sent

#### Scenario: Over-length title or text is rejected client-side

- **Given** a 201-character title or 5001-character text
- **When** the field value exceeds `CHAPTER_SECTION_LIMITS` and the DM clicks Save
- **Then** the counter turns red (`201 / 200` or `5001 / 5000`), an inline alert (`Title must be at most 200 characters.` or `Text must be at most 5000 characters.`) appears live with `aria-invalid="true"`, the invalid field receives focus, and no PUT is sent

### Requirement: DM can delete a guide section with confirmation

The system SHALL let the DM delete a single section after confirming in a modal `ConfirmDialog` (`Delete section?`, `Delete section` / `Keep section`), saving the array without that section; deleting the last section SHALL leave a valid empty chapter.

#### Scenario: Confirm delete

- **Given** a chapter with sections `a`, `b`
- **When** the DM clicks `Delete` on `a` and confirms `Delete section` in the modal dialog
- **Then** a PUT is sent with only `b`, and `a` disappears from the list

#### Scenario: Declining delete

- **Given** the `Delete section?` modal dialog is open for section `a`
- **When** the DM clicks `Keep section` or presses Escape
- **Then** no request is sent and `a` remains

### Requirement: Failed saves do not desync the UI

The system SHALL update local guide state from the `200` PUT response's `sections` (deleting the chapter key when empty), abort in-flight saves on unmount without post-unmount state updates, keep the editor open with the server error (or generic fallback) on failure, and disable section controls while a save is in flight.

#### Scenario: Server rejects the save

- **Given** the editor open with valid-looking input
- **When** the PUT returns 400 with `{error: "text must be a non-empty string"}`
- **Then** that message is shown, the editor stays open, and the displayed sections are unchanged

#### Scenario: Controls disabled during save

- **Given** a PUT that has not yet resolved
- **When** the DM looks at Add, Edit, Delete and move controls
- **Then** they are disabled until the request settles

#### Scenario: In-flight save is aborted cleanly on unmount

- **Given** a PUT that has not yet resolved
- **When** `ChapterGuide` unmounts before the PUT settles
- **Then** the request is aborted via `AbortController` with no post-unmount state update or console error
