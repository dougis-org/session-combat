## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: DM can add a guide section to any chapter

The system SHALL let the DM add a section (kind, optional title, text) to the selected chapter, including a chapter with no sections, by saving the full updated array through `PUT /api/campaigns/:id/guide/:chapterId` with a generated unique section id.

#### Scenario: Add section on an empty chapter

- **Given** a DM viewing a chapter whose guide has no sections
- **When** the DM clicks "Add section", picks kind `dm-notes`, enters text, and saves
- **Then** one PUT is sent with `sections` containing exactly the new section with a non-empty id
- **And** after a 2xx response the section renders in the chapter list

#### Scenario: Add is blocked at the section cap

- **Given** a chapter that already has 60 sections
- **When** the DM views the guide
- **Then** the "Add section" button is disabled with a hint that the limit is reached

### Requirement: DM can edit a guide section

The system SHALL let the DM edit an existing section's kind, title and text inline with Save and Cancel, preserving `id` and, for sections with an `imageUrl`, preserving the image and allowing only title and text changes.

#### Scenario: Edit text and save

- **Given** a text section with id `s1`
- **When** the DM clicks Edit, changes the text, and saves
- **Then** a PUT is sent whose array has `s1` with the new text and all other sections unchanged
- **And** the block shows the new text, and "Push to players" sends the new text

#### Scenario: Cancel discards changes

- **Given** a section in edit mode with modified text
- **When** the DM clicks Cancel
- **Then** no request is sent and the original text is shown

#### Scenario: Map sections keep their image

- **Given** a section with an `imageUrl`
- **When** the DM edits its title and saves
- **Then** the PUT payload retains the same `imageUrl` and the kind cannot be changed

### Requirement: Editor enforces section limits before saving

The system SHALL validate the editor against `CHAPTER_SECTION_LIMITS` (non-blank text, title <= 200, text <= 5000 characters) and show an inline alert without sending a request when invalid.

#### Scenario: Blank text is rejected client-side

- **Given** the editor open with whitespace-only text
- **When** the DM clicks Save
- **Then** an alert states the text is required and no PUT is sent

#### Scenario: Over-length title or text is rejected client-side

- **Given** a 201-character title or 5001-character text
- **When** the DM clicks Save
- **Then** an alert names the exceeded limit and no PUT is sent

### Requirement: DM can delete a guide section with confirmation

The system SHALL let the DM delete a single section after an inline confirm step, saving the array without that section; deleting the last section SHALL leave a valid empty chapter.

#### Scenario: Confirm delete

- **Given** a chapter with sections `a`, `b`
- **When** the DM clicks Delete on `a` and then Confirm
- **Then** a PUT is sent with only `b`, and `a` disappears from the list

#### Scenario: Declining delete

- **Given** the delete confirmation is showing for section `a`
- **When** the DM clicks Cancel
- **Then** no request is sent and `a` remains

### Requirement: DM can reorder text sections

The system SHALL provide move up and move down controls on text sections that swap the section with its adjacent text section and persist the new order, with Up disabled on the first and Down on the last; map sections SHALL keep their positions.

#### Scenario: Move a section up

- **Given** text sections `a`, `b`, `c`
- **When** the DM clicks Move up on `c`
- **Then** a PUT is sent ordering `a`, `c`, `b` and the list renders in that order

#### Scenario: Boundary controls are disabled

- **Given** text sections `a`, `b`
- **When** the guide renders
- **Then** Move up on `a` and Move down on `b` are disabled

### Requirement: Failed saves do not desync the UI

The system SHALL update local guide state only after a successful PUT; on failure it SHALL keep the editor open, show the server error (or a generic message), and disable section controls while a save is in flight.

#### Scenario: Server rejects the save

- **Given** the editor open with valid-looking input
- **When** the PUT returns 400 with `{error: "text must be a non-empty string"}`
- **Then** that message is shown, the editor stays open, and the displayed sections are unchanged

#### Scenario: Controls disabled during save

- **Given** a PUT that has not yet resolved
- **When** the DM looks at Add, Edit, Delete and move controls
- **Then** they are disabled until the request settles

## Traceability

- Add on empty chapter / cap -> "DM can add a guide section to any chapter" -> tasks 2, 3, 5
- Inline edit, map image preserved -> "DM can edit a guide section" -> tasks 2, 4, 5
- Limits, inline errors -> "Editor enforces section limits before saving" -> task 4
- Delete with confirm -> "DM can delete a guide section with confirmation" -> tasks 2, 6
- Reorder -> "DM can reorder text sections" -> tasks 2, 7
- Save failure behavior (design decision 1) -> "Failed saves do not desync the UI" -> task 3
- Task-to-test mapping is in `tests.md`.

No non-functional categories are affected: no new endpoint or role, so existing DM-only access control on the guide route is unchanged.
