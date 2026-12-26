# storage-telemetry-seam-completion Specification

## Purpose

Defines where the saved-content and encounter-campaign linking storage methods live, how they report database failures, and that the `lib/storage.ts` facade does no console logging.

## Requirements

### Requirement: Saved-content methods live in a dedicated repo built on runStorageOp

The system SHALL implement `savedContent.list`, `savedContent.create`,
`savedContent.update`, and `savedContent.remove` in the
`lib/storage/savedContentRepo.ts` module, with each database operation wrapped
in a single `runStorageOp` call. `list` SHALL pass
`isEmpty: (result) => result.length === 0` so an empty result records a
`not_found` telemetry outcome; `create`, `update`, and `remove` SHALL pass no
`isEmpty`.

#### Scenario: Method resolves through its domain repo

- **Given** a caller invokes `storage.savedContent.list(campaignId, userId)`
- **When** the call executes
- **Then** it delegates to `savedContentRepo.list`, which performs the
  `savedContent` collection query inside a single `runStorageOp` call and
  resolves to `SavedContent[]`

#### Scenario: Database failure during a saved-content list

- **Given** `savedContentRepo.list` and a `savedContent` `find().toArray()`
  call that rejects with a driver error
- **When** `storage.savedContent.list(campaignId, userId)` is awaited
- **Then** it rejects with a `StorageError` whose `op` is
  `"savedContent.list"` and `collection` is
  `"savedContent"`, the original error is available as `error.cause`, and
  exactly one `logStorageEvent` call with `outcome: "error"` was made —
  it does **not** resolve to `[]`

#### Scenario: All four saved-content methods live in the repo

- **Given** the storage modules
- **When** the module boundaries are inspected
- **Then** `list`, `create`, `update`, and `remove` are each defined in
  `savedContentRepo.ts`, and `lib/storage.ts` holds only a delegation to each

### Requirement: Encounter-campaign linking methods live in encounterRepo, built on runStorageOp

The system SHALL implement `loadEncountersByIds`, `addEncounterToCampaign`,
and `removeEncounterFromCampaign` in the
`lib/storage/encounterRepo.ts` module, with each database operation wrapped in
a single `runStorageOp` call. `loadEncountersByIds` SHALL pass
`isEmpty: (result) => result.length === 0`; the two campaign-link mutators
SHALL pass no `isEmpty`.

#### Scenario: Method resolves through its domain repo

- **Given** a caller invokes
  `storage.addEncounterToCampaign(campaignId, encounterId, dmUserId)`
- **When** the call executes
- **Then** it delegates to `encounterRepo.addEncounterToCampaign`, which
  performs the `campaigns` collection `updateOne` (`$addToSet`) inside a
  single `runStorageOp` call and resolves to `void`

#### Scenario: Database failure during an encounter unlink

- **Given** `encounterRepo.removeEncounterFromCampaign` and a `campaigns`
  collection `updateOne` call that rejects with a driver error
- **When** `storage.removeEncounterFromCampaign(campaignId, encounterId, dmUserId)`
  is awaited
- **Then** it rejects with a `StorageError` whose `op` is
  `"removeEncounterFromCampaign"` and `collection` is `"campaigns"`, and
  exactly one `logStorageEvent` call with `outcome: "error"` was made

#### Scenario: All three encounter-linking methods live in the repo

- **Given** the storage modules
- **When** the module boundaries are inspected
- **Then** `loadEncountersByIds`, `addEncounterToCampaign`, and
  `removeEncounterFromCampaign` are each defined in `encounterRepo.ts`, and
  `lib/storage.ts` holds only a delegation to each

### Requirement: lib/storage.ts has zero console.error/console.warn call sites

`lib/storage.ts` SHALL contain no `console.error` or `console.warn` call sites.
Every storage operation it exposes SHALL log its outcome through
`logStorageEvent` via `runStorageOp`.

#### Scenario: Facade file does not log to the console

- **Given** the current `lib/storage.ts`
- **When** it is searched for `console.error` or `console.warn`
- **Then** zero matches are found

### Requirement: Saved-content and encounter-linking failures are never masked

A database failure in any saved-content or encounter-campaign linking method SHALL
reject; it SHALL NOT resolve to a sentinel value.

#### Scenario: Transient connection failure

- **Given** a transient MongoDB connection failure during any of the 7 methods
- **When** the underlying driver call rejects
- **Then** the method rejects with a `StorageError` carrying the original
  error as `.cause`, and no method silently resolves to `[]`, `null`, `false`, or
  `undefined` in place of the real failure
