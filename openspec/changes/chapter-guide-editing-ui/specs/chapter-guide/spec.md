## ADDED Requirements

### Requirement: Chapter Guide edit mode

The system SHALL let the active DM open a per-chapter edit mode on `/campaigns/[id]/guide` via `Edit guide` (chapter has sections) or `Add section` (chapter has none), edit a local draft of that chapter's sections, and leave via `Save` or `Cancel`, sending nothing to the server until `Save`.

#### Scenario: Enter and leave edit mode

- **Given** a DM viewing a chapter with sections
- **When** they press `Edit guide`
- **Then** `data-testid="guide-editor"` renders one `guide-editor-section` card per section with kind, title and text fields
- **When** they press `Cancel` with no changes
- **Then** read mode returns, no dialog opens, and no request is sent

#### Scenario: Empty-state authoring

- **Given** a chapter with no sections, or a campaign whose guide is `{ chapters: [] }`
- **When** the DM presses `Add section` in the empty state
- **Then** edit mode opens with one blank `read-aloud` section whose title input has focus
- **When** they enter text and press `Save`
- **Then** `PUT /api/campaigns/C/guide/<chapterId>` is sent and the chapter renders its sections in read mode

#### Scenario: Add section and section limit

- **Given** edit mode
- **When** the DM presses `Add section`
- **Then** a blank section (kind `read-aloud`, unique id) is appended, its title input has focus, and the counter reads `{n} / 60 sections`
- **When** 60 sections exist
- **Then** `Add section` is disabled

### Requirement: Draft validation mirrors the server

The system SHALL validate the draft client-side with the same limits (`CHAPTER_SECTION_LIMITS`) and messages as the write API, show counters `{count} / {max}`, omit blank titles from the payload, send text untrimmed, and not send a request while the draft is invalid.

#### Scenario: Counters and client validation parity

- **Given** a section text of 4990 characters
- **Then** the counter reads `4990 / 5000`
- **When** text exceeds 5000 characters or title exceeds 200
- **Then** the counter is red, `text exceeds maximum length of 5000 characters` (or `title exceeds maximum length of 200 characters`) shows inline, the field has `aria-invalid="true"`, and pressing `Save` sends no request

#### Scenario: Blank text is rejected and blank title omitted

- **Given** a section whose text is empty or whitespace only
- **When** the DM presses `Save`
- **Then** `text must be a non-empty string` shows on that field, focus moves to the first invalid field, and no request is sent
- **Given** a valid draft with a blank title
- **When** it is saved
- **Then** the payload section has no `title` key (never `""`)

### Requirement: Delete and reorder sections

The system SHALL allow deleting a section (with confirmation unless it is brand new and blank) and moving sections up or down using native buttons, changing only the draft until `Save`.

#### Scenario: Delete requires confirmation

- **Given** edit mode with several sections
- **When** the DM presses `Delete section 2`
- **Then** a danger confirm dialog (`Delete section?`, `Delete section` / `Keep section`) opens
- **When** confirmed
- **Then** the section leaves the draft, nothing has been sent, and a status announces `Section deleted, {total} remaining`
- **When** `Keep section` is chosen
- **Then** the draft is unchanged

#### Scenario: Blank new section deletes without confirmation

- **Given** a just-added section with empty title and text
- **When** the DM presses its `Delete section` button
- **Then** it is removed with no dialog

#### Scenario: Reorder sections

- **Given** 3 sections in edit mode
- **When** the DM presses `Move section 2 up`
- **Then** draft order changes, `Move section 1 up` is disabled at the boundary, a status announces `Section moved to position {m} of {total}`, and the saved order is unchanged until `Save`

### Requirement: Save a chapter's sections

The system SHALL save the draft with `PUT /api/campaigns/[id]/guide/[chapterId]` `{ sections }` in draft order, never call `DELETE` (an emptied chapter sends `sections: []`), replace local state with the response sections, and on failure keep the draft and show the server message verbatim.

#### Scenario: Save succeeds

- **Given** a dirty, valid draft
- **When** the DM presses `Save`
- **Then** the request is sent, the button shows `Saving…` and inputs, add/move/delete, chapter navigation and `Cancel` are disabled
- **And** on `200` read mode renders the response sections, a `role="status"` message `Chapter guide saved` is announced, and focus moves to `Edit guide`

#### Scenario: Save fails and can be retried

- **Given** the server returns `400` (e.g. `sections 0.title: title exceeds maximum length of 200 characters`), `404 Chapter not found`, `404 Campaign not found`, `500`, or a network failure
- **When** the DM presses `Save`
- **Then** the message is shown verbatim in a `role="alert"` (network failure: `Failed to save chapter guide. Please try again.`), focus moves to it, the draft and edit mode are preserved, and no redirect occurs
- **When** the server recovers and `Save` is pressed again
- **Then** the request is re-sent and succeeds

#### Scenario: Save in flight disables editing

- **Given** a save request is pending
- **When** the component unmounts
- **Then** the request is aborted and no state update or console error follows

### Requirement: Unsaved-changes protection

The system SHALL, while the draft differs from the saved chapter, prompt before discarding it on in-page chapter navigation, register a `beforeunload` handler, and intercept same-origin link clicks with the same discard dialog; a clean edit session SHALL never prompt. Browser Back/Forward is not intercepted.

#### Scenario: Chapter navigation is guarded while dirty

- **Given** unsaved edits
- **When** the DM uses `Previous chapter`, `Next chapter` or the `Chapter` select
- **Then** a danger dialog `Discard unsaved changes?` opens and the chapter does not change
- **When** `Discard changes` is chosen
- **Then** edits are dropped and the chapter changes
- **When** `Keep editing` is chosen (or Escape)
- **Then** edits and chapter are unchanged and the select shows the current chapter
- **Given** no edits (including an opened but untouched edit session)
- **Then** navigation never prompts

#### Scenario: Reload and link navigation are guarded while dirty

- **Given** unsaved edits
- **Then** a `beforeunload` handler is registered, and it is removed after Save, Cancel, discard, or unmount
- **When** the DM clicks a same-origin link (e.g. a campaign nav tab) with the primary button and no modifier key
- **Then** the click is prevented, the discard dialog opens, and navigation via `router.push` happens only after `Discard changes`
- **And** modifier clicks, `target="_blank"`, `download`, hash-only and cross-origin links are not intercepted

### Requirement: Push is gated by saved content

The system SHALL keep read-mode blocks in a collapsible `Saved version (Push sends this text)` region (`<details>`, open by default) beneath the editor, and SHALL disable every Push/Resend/Retry button there while the draft is dirty, with the hint `Save or cancel your edits before pushing`.

#### Scenario: Push is disabled while edits are unsaved

- **Given** edit mode on a chapter with a saved `read-aloud` section
- **When** the draft is clean
- **Then** Push buttons are enabled
- **When** the DM changes any field
- **Then** every Push/Resend/Retry button in the region is disabled with the hint title
- **When** Save or Cancel completes
- **Then** Push buttons are enabled and pushing sends the saved text

#### Scenario: Saved version region is collapsible

- **Given** edit mode on a chapter with saved sections
- **When** the DM collapses the `Saved version` summary
- **Then** the saved blocks are hidden but remain mounted (cooldown timers and push state are preserved) and push remains gated while dirty
- **Given** a chapter with no saved sections
- **Then** the region is not rendered

### Requirement: Editor accessibility and focus management

The system SHALL give every editor control an accessible name, associate counters and errors with fields via `aria-describedby`, operate with the keyboard only (no drag-and-drop), and manage focus after add, delete, move, save, failed save and cancel.

#### Scenario: Focus management

- **Given** edit mode
- **Then** controls are named `Section {n} kind`, `Section {n} title (optional)`, `Section {n} text`, `Move section {n} up|down`, `Delete section {n}`
- **When** a section is added, deleted, moved, saved, fails to save, or editing is cancelled
- **Then** focus lands respectively on the new section's title input; the next (else previous, else `Add section`) section's kind select; the same direction button of the moved section (or the other move button when now disabled); `Edit guide`/`Add section`; the save error alert; and `Edit guide`/`Add section`
- **And** `Enter` in a textarea inserts a newline and never submits

### Requirement: Reliability of edit-session teardown

The system SHALL abort an in-flight save and remove its `beforeunload` and click listeners when the Chapter Guide unmounts or the draft becomes clean, without later state updates or console errors.

#### Scenario: Unmount safety and listener cleanup

- **Given** an edit session with a pending save or unsaved edits
- **When** the component unmounts or the draft becomes clean
- **Then** the save request is aborted with no later state update, and the `beforeunload` and click listeners are removed
- See functional scenarios: "Save in flight disables editing", "Reload and link navigation are guarded while dirty".

### Requirement: Editing controls are DM-only

The system SHALL render `Edit guide`, `Add section` and the editor only for the active DM, and SHALL NOT render them for any visitor redirected away from the page.

#### Scenario: No client-side privilege expansion

- **Given** a non-DM user
- **When** they open `/campaigns/C/guide`
- **Then** they are redirected to `/campaigns/C` and never see an editing control
- See functional scenario: "Non-DM or 404 guide response redirects to campaign page".

## MODIFIED Requirements

### Requirement: Chapter Guide UI and scene push workflow

The system SHALL render `/campaigns/[id]/guide` for active DMs to browse all campaign chapters, set the active chapter, read formatted chapter sections, and push `read-aloud` and `handout` blocks to players as scene messages, redirecting non-DM / `404` visitors back to `/campaigns/[id]`.

#### Scenario: Chapter navigation, header, and active chapter update

- **Given** a DM opens `/campaigns/C/guide` for a campaign with chapters and a `currentChapterId`
- **When** the page loads
- **Then** it opens on `currentChapterId` (falling back to the first chapter if missing or unknown) and renders `title`, `levelRange`, `location`, and `description`
- **And** the DM can move across all campaign chapters using `<select aria-label="Chapter">`, `Previous chapter`, and `Next chapter` (disabled at boundaries)
- **And** viewing the current chapter displays a `Current chapter` badge, while viewing another chapter shows `Make current chapter` which sends `PATCH /api/campaigns/C` with `{ currentChapterId }`

#### Scenario: Section kind rendering and empty chapter state

- **Given** a DM views a chapter on `/campaigns/C/guide`
- **When** the chapter has `read-aloud`, `handout`, and `dm-notes` sections
- **Then** every block renders with `data-testid="guide-section"`, `data-kind`, and `whitespace-pre-wrap` on its text
- **And** `read-aloud` and `handout` blocks render a `Push to players` button, while `dm-notes` blocks display a `DM only` marker and no push button
- **When** a chapter has no guide sections (including campaigns with `{ chapters: [] }`)
- **Then** the chapter header still renders along with an empty-state note stating no guide content is available for this chapter and an `Add section` button that opens edit mode

#### Scenario: Push to players state transitions and resend cooldown

- **Given** a DM views a `read-aloud` or `handout` section on `/campaigns/C/guide`
- **When** the DM clicks `Push to players`
- **Then** the button enters `Sending…` (disabled) and calls `postSceneMessage(C, null, section.text)`
- **And** on success the button displays `Sent ✓` (disabled) for a short cooldown before switching to an enabled `Resend` button that can push the block again
- **And** on failure an inline `role="alert"` error message appears and the button switches to a working `Retry` button

#### Scenario: Non-DM or 404 guide response redirects to campaign page

- **Given** a non-DM user navigates directly to `/campaigns/C/guide` and `GET /api/campaigns/C/guide` returns `404`
- **When** the guide fetch completes
- **Then** no guide sections are rendered
- **And** the client redirects via `router.replace('/campaigns/C')`
- **And** no `Edit guide` or `Add section` control is rendered
