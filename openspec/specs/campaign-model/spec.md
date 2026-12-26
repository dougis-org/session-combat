# campaign-model Specification

## Purpose

Defines the data model, API contracts, and UI behaviour for the Campaign entity, including the `status` lifecycle enum, the `notes` freetext field, and the removal of the legacy `active` boolean.

## Requirements

### Requirement: Campaign status field

The system SHALL accept and persist a `status` field on Campaign with values `planning`, `active`, `on-hold`, or `completed`.

#### Scenario: Create campaign with explicit status

- **Given** an authenticated DM
- **When** POST `/api/campaigns` with `{ status: 'planning' }`
- **Then** the response includes `status: 'planning'` and `active` is absent from the response body

#### Scenario: Create campaign with no status defaults to 'active'

- **Given** an authenticated DM
- **When** POST `/api/campaigns` with no `status` field
- **Then** the response includes `status: 'active'`

#### Scenario: PATCH campaign with valid status updates correctly

- **Given** an existing campaign with `status: 'active'`
- **When** PATCH `/api/campaigns/[id]` with `{ status: 'on-hold' }`
- **Then** the response includes `status: 'on-hold'` and the document is persisted

#### Scenario: PATCH campaign with invalid status is rejected

- **Given** an existing campaign
- **When** PATCH `/api/campaigns/[id]` with `{ status: 'running' }`
- **Then** the response is 400 with an error message indicating invalid status

### Requirement: Campaign notes field

The system SHALL accept and persist a `notes` field on Campaign as a plain string up to 10,000 characters.

#### Scenario: PATCH campaign with notes under limit

- **Given** an existing campaign
- **When** PATCH `/api/campaigns/[id]` with `{ notes: 'string of 10000 chars or fewer' }`
- **Then** the response is 200 and `notes` is persisted

#### Scenario: PATCH campaign with notes over limit is rejected

- **Given** an existing campaign
- **When** PATCH `/api/campaigns/[id]` with a `notes` value of 10,001 characters
- **Then** the response is 400 with an error message about notes length

#### Scenario: Notes defaults to empty string on create

- **Given** an authenticated DM
- **When** POST `/api/campaigns` with no `notes` field
- **Then** the response includes `notes: ''`

### Requirement: Campaign copy sets status to 'planning'

The system SHALL set `status: 'planning'` when copying a global campaign template.

#### Scenario: Copy global campaign template

- **Given** an existing global campaign template
- **When** POST `/api/campaigns/global/[id]/copy`
- **Then** the new campaign has `status: 'planning'` and `active` is absent

### Requirement: Campaign dashboard filters by status

The system SHALL display only campaigns with `status === 'active'` in the Active Campaign Dashboard section.

#### Scenario: Active campaign appears in dashboard

- **Given** a campaign with `status: 'active'`
- **When** the DM views `/campaigns`
- **Then** the campaign appears in the Active Campaigns section

#### Scenario: Non-active campaign excluded from dashboard

- **Given** a campaign with `status: 'planning'`
- **When** the DM views `/campaigns`
- **Then** the campaign does not appear in the Active Campaigns section (but is still visible in the campaign management list below)

#### Scenario: No active campaigns renders CTA

- **Given** no campaigns have `status: 'active'`
- **When** the DM views `/campaigns`
- **Then** the dashboard section shows a CTA card with text "set one to Active or create a new one"

### Requirement: Campaign status badge in list

The system SHALL render a coloured status badge on each campaign row in the management list.

#### Scenario: Each status value renders correct badge colour

- **Given** four campaigns each with a different status value
- **When** the DM views the campaign list
- **Then**:
  - `planning` → badge with `bg-slate-600`
  - `active` → badge with `bg-green-700`
  - `on-hold` → badge with `bg-yellow-600`
  - `completed` → badge with `bg-gray-600`

### Requirement: Campaign dashboard shows notes snippet

The system SHALL display the first 3–4 lines of DM notes in the dashboard campaign card when notes are non-empty.

#### Scenario: Non-empty notes renders snippet

- **Given** a campaign with `status: 'active'` and `notes: 'Quest: find the orb...'`
- **When** the DM views `/campaigns`
- **Then** the campaign card includes a DM Notes section with a truncated snippet and a link to edit

#### Scenario: Empty notes renders no notes section

- **Given** a campaign with `status: 'active'` and `notes: ''`
- **When** the DM views `/campaigns`
- **Then** the campaign card has no DM Notes section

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

### Requirement: Campaign form — notes textarea

The system SHALL present a notes textarea in the campaign create/edit form.

#### Scenario: Notes textarea renders with current value

- **Given** an existing campaign with `notes: 'Party at level 5'`
- **When** the DM opens the edit form
- **Then** the notes textarea contains "Party at level 5"

#### Scenario: Textarea enforces 10,000 char max client-side

- **Given** the campaign edit form is open
- **When** the DM views the notes textarea
- **Then** the textarea has `maxLength={10000}` and a character counter is visible

### Requirement: Security — notes stored as plain string

The system SHALL store and return campaign `notes` as a plain string without HTML processing or script execution.

#### Scenario: Notes stored as plain string — no XSS vector

- **Given** a DM submits notes containing `<script>alert(1)</script>`
- **When** the notes are stored and retrieved
- **Then** the value is stored and returned as a plain string with no HTML processing or execution

### Requirement: Reliability — legacy document compatibility

The system SHALL treat any Campaign document missing a `status` or `notes` field as if it were `status: 'active'` and `notes: ''` respectively. This normalisation MUST be applied at the storage layer (on read) so that all downstream consumers — dashboard filtering, list rendering, PATCH handler, and API responses — see a fully-populated Campaign object.

#### Scenario: Legacy document missing `status` appears in Active dashboard

- **Given** a MongoDB document with no `status` field (pre-migration)
- **When** the DM views the `/campaigns` dashboard
- **Then** the campaign appears in the Active Campaigns section

#### Scenario: Legacy document missing `status` shows correct badge

- **Given** a MongoDB document with no `status` field
- **When** the DM views the campaign management list
- **Then** the status badge renders as "Active" with `bg-green-700`

#### Scenario: PATCH on legacy document handled gracefully

- **Given** a MongoDB document with no `status` field
- **When** the PATCH handler loads the campaign
- **Then** the campaign is treated as `status: 'active'` and the PATCH proceeds without error

### Requirement: Campaign encounter links field

The system SHALL accept and normalize an `encounterIds` field on
`Campaign` representing the many-to-many link from a campaign to the
encounters available to it.

#### Scenario: Type declaration accepts encounterIds

- **Given** a `Campaign` object being constructed in application code
- **When** it includes `encounterIds: ['enc-1', 'enc-2']`
- **Then** the object type-checks against the `Campaign` interface in
  `lib/types.ts` with no compiler error

#### Scenario: Load campaign with existing encounterIds preserves the array

- **Given** a campaign document stored in MongoDB with
  `encounterIds: ['enc-1', 'enc-2']`
- **When** `storage.loadCampaignById(id, userId)` or
  `storage.loadCampaigns(userId)` reads that document
- **Then** the returned `Campaign` object's `encounterIds` is exactly
  `['enc-1', 'enc-2']`, unchanged

#### Scenario: Load legacy campaign with no encounterIds field defaults to empty array

- **Given** a campaign document stored in MongoDB that predates this
  change and has no `encounterIds` key at all
- **When** `storage.loadCampaignById(id, userId)` or
  `storage.loadCampaigns(userId)` reads that document
- **Then** the returned `Campaign` object's `encounterIds` is `[]`

#### Scenario: Load campaign with a malformed encounterIds value defaults to empty array

- **Given** a campaign document stored in MongoDB where `encounterIds`
  is present but is not an array (for example `null` or a string)
- **When** `storage.loadCampaignById(id, userId)` or
  `storage.loadCampaigns(userId)` reads that document
- **Then** the returned `Campaign` object's `encounterIds` is `[]`

#### Scenario: Saving a campaign persists encounterIds without a dedicated write path

- **Given** an in-memory `Campaign` object with
  `encounterIds: ['enc-1']`
- **When** `storage.saveCampaign(campaign)` is called
- **Then** the persisted document in the `campaigns` collection includes
  `encounterIds: ['enc-1']`, without any change to `saveCampaign()`
  beyond what already exists (the full object is spread into `$set`)
