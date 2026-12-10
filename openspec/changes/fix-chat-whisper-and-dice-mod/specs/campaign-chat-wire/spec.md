## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: Whisper recipient persists

The system SHALL keep a selected whisper recipient in explicit composer state, independent of the message text, and show it as a recipient chip with a clear control. When Whisper is chosen with no recipient, a recipient picker SHALL be shown and sending SHALL be blocked until one is chosen.

#### Scenario: Recipient survives typing after mention

- **Given** the composer scope is Whisper and `@alice` was selected from the dropdown
- **When** the user types a space and further text
- **Then** `visibility` remains `{ scope: 'direct', toUserId: <alice> }` and the chip shows `@alice`

#### Scenario: Whisper without recipient cannot send

- **Given** scope is Whisper with no recipient
- **When** the user presses Send
- **Then** no POST is made and the recipient picker is visible

#### Scenario: Clearing the recipient

- **Given** a recipient chip is shown
- **When** the user activates its clear control
- **Then** the recipient is removed and the picker is shown

### Requirement: Mention dropdown keyboard navigation

The system SHALL let users navigate `MentionDropdown` with ArrowUp/ArrowDown (wrapping), select with Enter or Tab, and expose `role="listbox"`/`option` with `aria-selected`. Enter SHALL send the message only when the dropdown is closed.

#### Scenario: Arrow and Enter select a member

- **Given** the dropdown shows two members
- **When** the user presses ArrowDown then Enter
- **Then** the second member is selected, the recipient is set, and no message is sent

#### Scenario: Enter sends when closed

- **Given** the dropdown is closed and text is entered
- **When** the user presses Enter
- **Then** the message is sent

### Requirement: Sent messages render once

The system SHALL render a locally sent message exactly once, replacing the `pending-*` item with the persisted message returned by POST, regardless of whether the SSE echo arrives before or after the POST response.

#### Scenario: SSE echo after POST response

- **Given** a pending message was added and POST returned message `m1`
- **When** the SSE `message` event for `m1` arrives
- **Then** the feed contains `m1` once and no pending item

#### Scenario: SSE echo before POST response

- **Given** a pending message exists and the SSE event for `m1` arrives first
- **When** the POST response for `m1` then resolves
- **Then** the feed contains `m1` once and no pending item

### Requirement: Send failure rolls back

The system SHALL, when POST fails (non-2xx or network error), remove the pending item, keep the composer text and visibility, and show an inline error with a Retry control.

#### Scenario: POST returns 500

- **Given** a pending message was added
- **When** POST returns 500
- **Then** the pending item is removed, the text is preserved, and an inline error with Retry is visible

#### Scenario: Retry succeeds

- **Given** an inline send error is shown
- **When** the user activates Retry and POST succeeds
- **Then** the error clears and the message renders once

## Traceability

- Whisper reset bug -> Whisper recipient persists; Mention dropdown keyboard navigation (Decisions 1, 2) -> Tasks 1, 2
- Duplicate/optimistic bug -> Sent messages render once; Send failure rolls back (Decision 3) -> Task 3
