## ADDED Requirements

### Requirement: Campaign form — status selector

The system SHALL present a 4-state toggleable status pill group (`Planning`, `Active`, `On Hold`, `Completed`) in the campaign create/edit form directly below the Name / Module fields and above the Chapters section, using each status's existing label and badge colour.

#### Scenario: Status selector renders at the top with current value pressed

- **Given** an existing campaign with `status: 'on-hold'`
- **When** the DM opens the campaign edit form
- **Then** the status selector group (`role="group"`, `aria-label="Campaign status"`) appears in the DOM after the Name / Module inputs and before the Chapters section, and the "On Hold" button has `aria-pressed="true"` while the other three buttons have `aria-pressed="false"`

#### Scenario: Clicking a status pill in Create mode selects it for submission

- **Given** the campaign create form is open with `status: 'active'` and a valid campaign name
- **When** the DM clicks the "Planning" status pill and clicks "Create Campaign"
- **Then** `onSave` is called with a campaign object where `status === 'planning'`

#### Scenario: Status pills are keyboard accessible and disabled while saving in Create mode

- **Given** the campaign create form is submitting
- **When** the save request is in flight
- **Then** all four status buttons are disabled until the request settles

### Requirement: Campaign edit form — auto-save

The system SHALL auto-save edits in Campaign Edit mode (`isNew === false`) without a Save or Cancel button, providing a live save-status indicator and a Done button while keeping the editor open and updating the campaign list in place.

#### Scenario: Clicking a status pill in Edit mode saves immediately

- **Given** an existing campaign with `status: 'planning'` is open in Edit mode
- **When** the DM clicks the "Active" status pill
- **Then** `onSave` is called immediately with `status === 'active'`, no Save Campaign button is rendered, the editor remains open, and the campaign card updates in place on `/campaigns` (moving into Active Campaigns)

#### Scenario: Chapter mutations in Edit mode save immediately

- **Given** an existing campaign is open in Edit mode
- **When** the DM adds, removes, reorders, or sets/clears the active chapter
- **Then** `onSave` is called immediately with the updated `chapters` and sanitized `currentChapterId`

#### Scenario: Text field edits in Edit mode debounce and flush on blur

- **Given** an existing campaign is open in Edit mode
- **When** the DM edits Campaign Name, Module / Adventure, a chapter title, or DM Notes
- **Then** `onSave` is not called on every keystroke, is called once after the debounce interval (500ms), and flushes immediately if the field blurs while dirty

#### Scenario: Clicking Done flushes pending valid text edits before closing

- **Given** an existing campaign is open in Edit mode with an unflushed debounced edit to DM Notes
- **When** the DM clicks "Done"
- **Then** the pending save is flushed to `onSave` and `onCancel` (close) is called only after the save succeeds

#### Scenario: Clearing Campaign Name blocks auto-save and displays validation error

- **Given** an existing campaign is open in Edit mode
- **When** the DM clears Campaign Name to whitespace
- **Then** `onSave` is not called, an inline validation error "Campaign name is required" is displayed, and clicking "Done" keeps the editor open until a non-empty name is restored

#### Scenario: Failed auto-save shows inline error with Retry and keeps editor open

- **Given** an existing campaign is open in Edit mode and the `PATCH` request fails
- **When** the DM clicks the "Active" status pill
- **Then** the editor remains open, displays an error status message with a "Retry" button, and clicking "Retry" re-sends the latest valid campaign snapshot

#### Scenario: Serialized latest-wins queue prevents out-of-order overwrites

- **Given** an existing campaign is open in Edit mode and a first auto-save `PATCH` is still in flight
- **When** the DM makes a second edit before the first `PATCH` resolves
- **Then** the second save waits until the first settles and then sends the latest snapshot, so at most one `PATCH` runs at a time and no edit is dropped

## REMOVED Requirements

### Requirement: Campaign form — status dropdown

**Reason**: Replaced by the top-placed toggleable 4-state status pill group (`Campaign form — status selector`) to eliminate scrolling past chapters and dropdown friction when activating campaigns (#959).

**Migration**: Replace `data-testid="status-select"` `<select>` interactions in tests and UI with the `role="group"` status pill buttons (`data-testid="status-option-<status>"`).
