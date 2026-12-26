# storage-op-telemetry-foundation Specification

## Purpose

Defines `runStorageOp`, `logStorageEvent` and `StorageError`, the shared wrapper that every storage repo uses to classify results, record telemetry and report database failures.

## Requirements

### Requirement: Not-found results never throw

The system SHALL treat a storage operation that completes successfully but
finds nothing (a `null`/absent single-record result classified by an
`isEmpty` predicate) as a normal, non-error return value from `runStorageOp`.

#### Scenario: Single-record lookup finds nothing

- **Given** a call to `runStorageOp({ name, collection, isEmpty: (r) => r === null }, fn)` where `fn()` resolves to `null`
- **When** `runStorageOp` completes
- **Then** it resolves to `null` (the unmodified `fn()` result) without throwing, and logs exactly one `logStorageEvent` call with `outcome: "not_found"`

#### Scenario: List query finds nothing

- **Given** a call to `runStorageOp({ name, collection }, fn)` (no `isEmpty` passed) where `fn()` resolves to `[]`
- **When** `runStorageOp` completes
- **Then** it resolves to `[]` without throwing, and logs exactly one `logStorageEvent` call with `outcome: "success"` (an empty list is not classified as `not_found` when no classifier is supplied)

### Requirement: Real failures always log and always rethrow as StorageError

The system SHALL, whenever the wrapped operation throws or rejects, log the
failure via `logStorageEvent` with `outcome: "error"` and then always rethrow —
never swallow it and never return a sentinel value. It SHALL rethrow a
`StorageError` with the original error as `cause`, unless `meta.rethrowAsIs`
returns `true` for that error.

#### Scenario: Wrapped operation throws

- **Given** a call to `runStorageOp({ name: "loadSpellById", collection: "spellTemplates" }, fn)` where `fn()` rejects with `new Error("connection refused")`
- **When** `runStorageOp` is awaited
- **Then** it rejects with a `StorageError` instance (not the original error, not a sentinel like `null`), and exactly one `logStorageEvent` call was made with `outcome: "error"` and the original error attached

#### Scenario: Failure occurs regardless of an isEmpty classifier being present

- **Given** a call to `runStorageOp({ name, collection, isEmpty: (r) => r === null }, fn)` where `fn()` rejects
- **When** `runStorageOp` is awaited
- **Then** it rejects with a `StorageError` (the `isEmpty` classifier is never invoked, since `fn()` never resolved)

#### Scenario: Error logging is unconditional

- **Given** any rejection from the wrapped function, with or without
  `rethrowAsIs`
- **When** `runStorageOp` handles it
- **Then** exactly one `logStorageEvent` call is made with `outcome: "error"`,
  the operation `name`, `collection`, and elapsed `durationMs`, before any error
  is propagated

### Requirement: logStorageEvent emits a fixed structured shape

The system SHALL provide `logStorageEvent({ name, collection, outcome,
durationMs, error? })` as the single seam for storage operation events. For every
call it SHALL emit a counter and a trace span that identify the operation, with
the same field set regardless of outcome.

#### Scenario: Success event

- **Given** a call to `logStorageEvent({ name: "loadCampaignById", collection: "campaigns", outcome: "success", durationMs: 12 })`
- **When** the call completes
- **Then** the counter is incremented with `name`, `collection`, and `outcome`,
  and a span lasting `durationMs` is recorded, with no `error` field required

#### Scenario: Error event carries the original error

- **Given** a call to `logStorageEvent({ name: "getMember", collection: "campaignMembers", outcome: "error", durationMs: 8, error: someError })` where `someError` is an `Error`
- **When** the call completes
- **Then** the counter is incremented with `outcome: "error"`, and the span has
  status `ERROR` and records `someError` as an exception

### Requirement: StorageError carries cause, op, and collection

The system SHALL provide a `StorageError` class whose instances expose the
original wrapped error via the standard `cause` property, plus readable `op`
and `collection` fields identifying which storage operation failed.

#### Scenario: StorageError construction

- **Given** `new StorageError("loadSpellById", "spellTemplates", { cause: originalError })`
- **When** the resulting instance is inspected
- **Then** `error.cause === originalError`, `error.op === "loadSpellById"`, `error.collection === "spellTemplates"`, and `error instanceof Error` is `true`

#### Scenario: StorageError thrown by runStorageOp is correlatable to its log line

- **Given** `runStorageOp` catches a failure and both logs it (via `logStorageEvent`) and throws a `StorageError`
- **When** a caller catches the thrown `StorageError`
- **Then** `error.op` and `error.collection` match the `name` and `collection` fields of the corresponding `logStorageEvent` call, allowing the two to be correlated

### Requirement: Domain errors bypass StorageError wrapping

The system SHALL allow a `runStorageOp` caller to declare, via an optional
`rethrowAsIs` predicate on `RunStorageOpMeta`, that certain errors thrown by the
wrapped function are meaningful domain errors and MUST be re-thrown unchanged
rather than replaced with a `StorageError`.

#### Scenario: Predicate matches the thrown error

- **Given** `runStorageOp({ name, collection, rethrowAsIs: (e) => e instanceof DuplicateMemberError }, fn)` where `fn()` rejects with a `DuplicateMemberError`
- **When** `runStorageOp` handles the rejection
- **Then** it logs one `logStorageEvent` with `outcome: "error"`, then re-throws
  the original `DuplicateMemberError` instance unchanged (not a `StorageError`)

#### Scenario: Predicate does not match the thrown error

- **Given** the same call where `fn()` rejects with a generic driver error that
  is not a `DuplicateMemberError`
- **When** `runStorageOp` handles the rejection
- **Then** it re-throws a `StorageError` (`cause` set to the original error), as
  it does when no `rethrowAsIs` is supplied

#### Scenario: No predicate supplied

- **Given** a `runStorageOp` call whose `meta` omits `rethrowAsIs`
- **When** `fn()` rejects
- **Then** a `StorageError` is always thrown

### Requirement: addMember preserves its duplicate-member contract

The system SHALL have `storage.addMember` throw `DuplicateMemberError` (not
`StorageError`) when the `campaignMembers` insert fails with a MongoDB
duplicate-key error (code `11000`), so the route handler that branches on
`error instanceof DuplicateMemberError` continues to work.

#### Scenario: Duplicate membership insert

- **Given** `membershipRepo.addMember` and a `campaignMembers` insert that
  rejects with `{ code: 11000 }`
- **When** `storage.addMember(member)` is awaited
- **Then** it rejects with a `DuplicateMemberError` for `member.campaignId` /
  `member.userId`, and `app/api/campaigns/[id]/members/route.ts`'s
  `error instanceof DuplicateMemberError` branch is taken (not the generic
  500 path)

#### Scenario: Non-duplicate insert failure

- **Given** the same method and an insert that rejects with a non-`11000` driver
  error
- **When** `storage.addMember(member)` is awaited
- **Then** it rejects with a `StorageError` (`op: "addMember"`,
  `collection: "campaignMembers"`)

### Requirement: runStorageOp measures operation duration

`runStorageOp` SHALL report the elapsed wall-clock time of the wrapped function
as `durationMs` for every outcome.

#### Scenario: Duration is captured for every operation

- **Given** a call to `runStorageOp` wrapping an `fn()` that takes some
  measurable time to settle
- **When** the operation completes (success, not-found, or error)
- **Then** the `durationMs` field logged via `logStorageEvent` reflects the
  elapsed wall-clock time of the `fn()` call, for all three outcomes
