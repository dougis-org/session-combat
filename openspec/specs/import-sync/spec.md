# import-sync Specification

## Purpose

Store external provider sync metadata (`externalSync`) on imported D&D Beyond characters, support overwriting an existing character in place via `overwrite: true` with a UI confirmation warning, and enforce user ownership and safe error recovery.

## Requirements

### Requirement: Character sync block

The system SHALL save an `externalSync` block containing the provider and URL when a character is imported from an external source.

#### Scenario: Importing from D&D Beyond URL

- **Given** a user provides a valid D&D Beyond character URL to the import endpoint
- **When** the import is successful
- **Then** the saved character document contains an `externalSync` object with `provider: "dndbeyond"` and `url` matching the provided URL

### Requirement: Character update via sync

The system SHALL allow updating an existing character by refetching from its `externalSync.url` using a full replace approach.

#### Scenario: Syncing an existing character

- **Given** an existing character has an `externalSync` block with a valid D&D Beyond URL
- **When** the sync action is invoked
- **Then** the character is re-imported from D&D Beyond, overwriting all stats but preserving its internal `id`

### Requirement: Sync UI and warning

The UI SHALL provide a sync action for characters with `externalSync` data and present a warning modal before executing the sync.

#### Scenario: Triggering sync from the UI

- **Given** a user views a character that has an `externalSync` block
- **When** they click "Sync from D&D Beyond"
- **Then** a warning modal appears explaining that local edits and HP will be lost

#### Scenario: Confirming sync

- **Given** the warning modal is open
- **When** the user clicks "Confirm"
- **Then** the sync action is invoked and upon success, the character data is updated in the UI

### Requirement: Import Endpoint Payload Handling

The system SHALL accept the `overwrite` flag during import to process a full replacement without creating duplicate characters.

#### Scenario: Re-importing with overwrite flag

- **Given** an existing character named "Bob" and the import endpoint receives a URL for "Bob" with `overwrite: true`
- **When** the endpoint processes the request
- **Then** the existing character record is updated, retaining its original `id` and `_id`

### Requirement: Sync endpoint latency budget

The sync API route SHALL complete within 2 seconds total when the upstream D&D Beyond API responds within 1 second.

#### Scenario: Latency budget for sync

- **Given** the D&D Beyond API responds within 1s
- **When** the sync operation is invoked
- **Then** the sync API route completes in under 2s total

### Requirement: Sync access control

The system SHALL restrict character sync operations to characters owned by the authenticated user.

#### Scenario: Access control on sync

- **Given** a user attempting to sync a character
- **When** the character belongs to a different user ID
- **Then** the system rejects the operation with a 403 or 404 (handled implicitly by existing import authorization layer)

### Requirement: Sync failure recovery

When the upstream D&D Beyond fetch fails, the system SHALL return an error response, leave the local character document unmodified, and display an error toast in the UI.

#### Scenario: Recovery behavior on failed fetch

- **Given** the D&D Beyond API is down or the character was deleted
- **When** a sync is attempted
- **Then** the API returns an error, the local character document is NOT modified, and the UI displays an error toast
