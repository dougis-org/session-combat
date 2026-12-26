# mongodb-driver-upgrade Specification

## Purpose

Defines the MongoDB driver v7 compatibility behaviors for standalone replica-set detection, change-stream invalidation recovery, change-stream pipeline opening, and GridFS attachment round-trips.

## Requirements

### Requirement: Standalone MongoDB detection continues to correctly select the polling transport under driver v7

The system SHALL continue to detect a non-replica-set (standalone) MongoDB instance via `lib/server/transport.ts`'s `detectReplicaSet()` and fall back to the polling transport, using the same error-matching conditions, under the `mongodb` v7 driver.

#### Scenario: Standalone MongoDB falls back to polling

- **Given** a testcontainers-provisioned standalone (non-replica-set) MongoDB instance running against the `mongodb` v7 driver
- **When** `detectReplicaSet()`'s probe `.watch([], { maxAwaitTimeMS: 100 })` call is triggered
- **Then** the thrown error still satisfies at least one of: message includes `'not running with --replSet'`, message includes `'$changeStream'`, `error.code === 76`, `error.code === 40573`
- **And** `subscribe()` selects the polling transport (`setInterval`-based `pollFn`) rather than attempting to open a change stream

### Requirement: Change-stream invalidation recovery continues to function under driver v7

The system SHALL continue to detect a `ChangeStreamInvalidatedError` and automatically reopen the shared change-stream cursor via `lib/server/transport.ts`'s `openStream()`, under the `mongodb` v7 driver.

#### Scenario: Change-stream invalidation triggers automatic reopen

- **Given** a testcontainers-provisioned replica-set MongoDB instance with an active change-stream cursor opened via `openStream()`
- **When** the watched collection or database is dropped or renamed, invalidating the change stream
- **Then** the thrown error's `.name` still equals `'ChangeStreamInvalidatedError'`
- **And** `openStream()`'s invalidation branch fires, closing the old cursor and successfully reopening a new one without requiring a process restart

### Requirement: The campaign event stream's `$changeStream` pipeline continues to open cleanly under driver v7's server-side stage-option validation

The system SHALL continue to successfully open its `Db.watch()` change stream — using the existing pipeline (`{ $match: { 'ns.coll': { $in: WATCHED_COLLECTIONS } } }`, options `{ fullDocument: 'updateLookup' }`) — under the `mongodb` v7 driver, given that stage-option validation has moved from client-side to server-side in v7.

#### Scenario: Existing change-stream pipeline opens without a server-side validation error

- **Given** a testcontainers-provisioned replica-set MongoDB instance running against the `mongodb` v7 driver
- **When** `openStream()` calls `client.db().watch([{ $match: { 'ns.coll': { $in: WATCHED_COLLECTIONS } } }], { fullDocument: 'updateLookup' })`
- **Then** the change stream opens successfully with no server-side stage-option validation error
- **And** documents written to the watched collections (`campaigns`, `campaignMessages`, `campaignRolls`) are observed by the stream as before

### Requirement: GridFS attachment round-trip continues to work correctly under driver v7

The system SHALL continue to correctly upload, locate, download, and delete GridFS-backed attachments via `lib/gridfs.ts`, under the `mongodb` v7 driver, despite the official v7 changelog not itemizing any GridFSBucket-specific changes.

#### Scenario: GridFS attachment round-trip

- **Given** a testcontainers-provisioned MongoDB instance running against the `mongodb` v7 driver
- **When** a file is uploaded via `uploadAttachment()`, located via `openDownloadStream()`'s internal `bucket.find({ _id })`, downloaded via the returned `GridFSBucketReadStream`, and then deleted via `deleteOrphanedAttachments()`'s `bucket.delete()`
- **Then** the downloaded byte content exactly matches the uploaded content
- **And** the file's `metadata` (`campaignId`, `status`, `uploadedAt`, `contentType`) round-trips correctly through `attachments.files`
- **And** after deletion, `verifyAttachmentCampaign()` returns `false` for the deleted attachment id
