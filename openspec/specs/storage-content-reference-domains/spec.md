# storage-content-reference-domains Specification

## Purpose

Defines how the session-log, character-share, spell-template and campaign-roll storage methods, plus `clear`, are split into repo modules under `lib/storage/`. It also fixes their error contract: a database failure rejects with a typed error, while an empty or missing result does not throw.

## Requirements

### Requirement: Content and reference domain methods live in per-domain repos

The system SHALL implement the session-log, campaign-character-share,
spell-template, and campaign-roll storage methods in dedicated modules
`lib/storage/sessionLogRepo.ts`, `lib/storage/shareRepo.ts`,
`lib/storage/spellRepo.ts`, and `lib/storage/rollRepo.ts`, and SHALL implement
`clear` in `lib/storage/storageMisc.ts`, with each database operation wrapped in
a single `runStorageOp` call.

#### Scenario: Method resolves through its domain repo

- **Given** a caller invokes `storage.loadSpellById(id)` with a well-formed id
- **When** the call executes
- **Then** it delegates to `spellRepo.loadSpellById`, which performs the
  `spellTemplates` `findOne` inside one `runStorageOp` call and resolves to the
  `SpellTemplate | null`

#### Scenario: Every method is defined in its repo

- **Given** the storage modules
- **When** the module boundaries are inspected
- **Then** `loadSessionLogs`, `getNextSessionNumber`, `saveSessionLog`,
  `updateSessionLog`, `deleteSessionLog`, `addShare`, `removeShare`,
  `listSharesForCampaign`, `listAllSharesForCampaign`, `loadSpells`,
  `loadSpellById`, `saveSpellTemplate`, `deleteSpellTemplate`,
  `spellExistsByNameAndSource`, `saveCampaignRoll`, and `listCampaignRolls` are
  each defined in one of the four repo modules, and `lib/storage.ts` holds only
  a delegation to each

#### Scenario: Repo functions do not create an import cycle

- **Given** a content or reference repo function needs another domain's method
- **When** it runs
- **Then** it calls that method via the `storage` facade or a direct
  sibling-function reference within the same module, so no new
  `repo -> lib/storage -> repo` import cycle exists

### Requirement: Content/reference storage failures surface as StorageError

The system SHALL, for every method in these repos, reject with a `StorageError`
(logged via `logStorageEvent` with `outcome: "error"`) when the underlying
MongoDB operation throws, instead of catching the error and returning a sentinel
value.

#### Scenario: Database failure during a spell read

- **Given** `spellRepo.loadSpellById` and a `spellTemplates` `findOne` that
  rejects with a driver error
- **When** `storage.loadSpellById(id)` is awaited with a well-formed id
- **Then** it rejects with a `StorageError` whose `op` is `"loadSpellById"` and
  `collection` is `"spellTemplates"`, the original error is available as
  `error.cause`, and exactly one `logStorageEvent` call with `outcome: "error"`
  was made

#### Scenario: Reads do not return an empty value on failure

- **Given** `loadSessionLogs`, `listSharesForCampaign`,
  `listAllSharesForCampaign`, `loadSpells`, `loadSpellById`, and
  `spellExistsByNameAndSource`
- **When** each is invoked while its collection operation rejects
- **Then** each rejects with `StorageError` and none returns `[]`, `null`, or
  `false`

#### Scenario: Roll methods report a failed operation

- **Given** `saveCampaignRoll` and `listCampaignRolls`
- **When** each is invoked while its `campaignRolls` collection operation rejects
- **Then** each rejects with a `StorageError` whose `collection` is
  `"campaignRolls"` and emits exactly one `logStorageEvent` with
  `outcome: "error"`

#### Scenario: clear surfaces a failed multi-collection delete

- **Given** `storageMisc.clear` and one of its seven `deleteMany` calls rejecting
- **When** `storage.clear(userId)` is awaited
- **Then** it rejects with a `StorageError` whose `op` is `"clear"`, and emits
  exactly one `logStorageEvent` with `outcome: "error"`

### Requirement: Not-found and input-guard paths remain non-throwing

The system SHALL treat a successful query returning no rows or no matching
document as a normal non-throwing result, and SHALL keep the pre-database
id-shape guard in `loadSpellById` and `deleteSpellTemplate` returning its
sentinel without invoking `runStorageOp`.

#### Scenario: Spell genuinely does not exist

- **Given** no `spellTemplates` document matches `id` and `GLOBAL_USER_ID`
- **When** `storage.loadSpellById(id)` is awaited
- **Then** it resolves to `null` without throwing, and `logStorageEvent` records
  `outcome: "not_found"`

#### Scenario: Malformed spell id is rejected before any database call

- **Given** an `id` that is empty, non-string, or longer than 64 characters
- **When** `storage.loadSpellById(id)` (or `storage.deleteSpellTemplate(id)`) is
  awaited
- **Then** `loadSpellById` resolves to `null` and `deleteSpellTemplate` resolves
  without performing any delete, no `getDatabase()` call is made, and no
  `logStorageEvent` call is made for that invocation

#### Scenario: Update/delete of a missing row

- **Given** `updateSessionLog` / `deleteSessionLog` / `removeShare` invoked for a
  row that does not exist
- **When** the operation completes successfully with no matched document
- **Then** `updateSessionLog` resolves to `null`, and `deleteSessionLog` /
  `removeShare` resolve to `false`, none of them throwing

#### Scenario: Empty list read

- **Given** a `sessionLogs` / `spellTemplates` / `campaignCharacterShares` query
  that matches no documents
- **When** the corresponding list method is awaited
- **Then** it resolves to `[]` without throwing, and `logStorageEvent` records
  `outcome: "not_found"`

### Requirement: Empty content/reference lists are recorded as not found

The list reads `loadSessionLogs`, `loadSpells`, `listSharesForCampaign` and
`listAllSharesForCampaign` SHALL pass `isEmpty: (result) => result.length === 0`
so an empty result records a `not_found` telemetry outcome.

#### Scenario: Empty list is classified as not found

- **Given** any of these four reads matching no documents
- **When** the read completes
- **Then** it resolves to `[]` and `logStorageEvent` records `outcome: "not_found"`

### Requirement: updateSessionLog writes only allowlisted fields

The system SHALL build the `updateSessionLog` `$set` document from an explicit
allowlist of mutable `SessionLogInput` fields, dropping `campaignId`, `userId`,
`id`, `_id`, and any unknown key from an untrusted patch body.

#### Scenario: Immutable and unknown patch keys are dropped

- **Given** `storage.updateSessionLog(id, userId, campaignId, patch)` where
  `patch` includes `title`, `campaignId`, `userId`, `id`, and an arbitrary key
- **When** the update executes
- **Then** the Mongo `$set` contains `title` (and other allowlisted fields) but
  none of `campaignId`, `userId`, `id`, `_id`, or the arbitrary key

### Requirement: addShare preserves the DuplicateShareError contract

The system SHALL, when the `campaignCharacterShares` insert fails with a MongoDB
duplicate-key error (`code === 11000`), reject with a `DuplicateShareError`
rather than a `StorageError`, routed through `runStorageOp`'s `rethrowAsIs`
predicate.

#### Scenario: Duplicate share insert

- **Given** `shareRepo.addShare` and an insert that rejects with an error whose
  `code` is `11000`
- **When** `storage.addShare(share)` is awaited
- **Then** it rejects with a `DuplicateShareError` for that campaign/character,
  not a `StorageError`

#### Scenario: Non-duplicate insert failure

- **Given** `shareRepo.addShare` and an insert that rejects with a generic
  driver error
- **When** `storage.addShare(share)` is awaited
- **Then** it rejects with a `StorageError` whose `op` is `"addShare"` and
  `collection` is `"campaignCharacterShares"`, with the original error as
  `cause`

### Requirement: Spell-by-id route distinguishes outage from not-found

The system SHALL cause `app/api/spells/[id]/route.ts` to respond HTTP 500 (with
the failure logged) when `spellRepo.loadSpellById` rejects with a `StorageError`,
and HTTP 404 only when it resolves to `null`.

#### Scenario: Database outage on GET spell

- **Given** `spellRepo.loadSpellById` rejecting with a `StorageError`
- **When** `GET /api/spells/{id}` is handled
- **Then** the response status is 500, the body is the generic
  `"Failed to load spell"` error, and the `StorageError` is written to the
  server log

#### Scenario: Genuinely missing spell on GET

- **Given** `spellRepo.loadSpellById` resolving to `null`
- **When** `GET /api/spells/{id}` is handled
- **Then** the response status is 404 with body `"Spell not found"`

### Requirement: Spell dedupe tolerates a thrown existence check

The system SHALL make `lib/import/dedupeEngine.ts` fail the affected import item
cleanly (counted as an error, batch continues, nothing saved) when
`spellRepo.spellExistsByNameAndSource` or
`monsterTemplateRepo.findMonsterByNameAndSource`
rejects, rather than proceeding as though the item is not a duplicate.

#### Scenario: Database failure during spell dedupe

- **Given** an import run and `spellRepo.spellExistsByNameAndSource` rejecting with
  a `StorageError`
- **When** the dedupe step for a spell executes
- **Then** the item is counted as an error, `spellRepo.saveSpellTemplate` is not
  called for it, the failure is logged, and subsequent items still process

### Requirement: Content/reference storage facade shape is preserved

The system SHALL keep every session-log, share, spell, roll and `clear` method
accessible as `storage.<name>`, delegating to its repo with the same TypeScript
signature. Callers MAY import the repo modules directly instead.

#### Scenario: Facade exposes the repo methods

- **Given** the `storage` object exported by `lib/storage.ts`
- **When** the session-log, share, spell, roll and `clear` methods are read from it
- **Then** each one is a function that calls the repo function of the same name

#### Scenario: Unplanned facade change fails a test

- **Given** `tests/unit/lib/storage/facadeShape.test.ts`, which pins the number
  of own-enumerable keys on `storage`
- **When** a method is added to or removed from the facade without updating it
- **Then** the test fails

### Requirement: storage.load aggregate session loader is removed

The system SHALL NOT expose `storage.load`. Consumers that need aggregate
session data SHALL compose the per-domain loaders (`loadEncounters`,
`loadCharacters`, `loadParties`, `loadCampaigns`, `loadCombatState`) directly.

#### Scenario: load is no longer part of the facade

- **Given** the `storage` object
- **When** `storage.load` is accessed
- **Then** it is `undefined`, and no source file under `app/`, `lib/`, or
  `scripts/` calls `storage.load`

### Requirement: Security of content/reference storage errors

A `StorageError` raised by any session-log, share, spell, roll or `clear` method
SHALL expose only the operation name and collection name in its `message`. Raw
driver text, connection strings and credentials MUST remain confined to
`error.cause` and server-side logs.

#### Scenario: Error message does not leak infrastructure detail

- **Given** any of these methods rejecting with `StorageError`
- **When** `StorageError.message` is inspected
- **Then** it contains only the operation name and collection name — no
  connection string, credentials, or raw driver text

### Requirement: Campaign roll reads are scoped by visibility

`listCampaignRolls` MUST return only rolls the caller may see: `group`-scoped
rolls, the caller's own rolls and, for a DM, `dm-only` rolls.

#### Scenario: Roll visibility for a non-DM member

- **Given** `listCampaignRolls` invoked by a non-DM member
- **When** the query runs
- **Then** the `$or` visibility filter matches only `group`-scoped rolls and the
  caller's own rolls, and the `dm-only` clause is added only for a DM

### Requirement: Content/reference operations emit one telemetry event

Every one of these methods whose collection operation throws SHALL emit exactly
one `logStorageEvent` with `outcome: "error"`, and every read that reaches the
database SHALL emit exactly one event with the matching `outcome`.

#### Scenario: Failure is observable

- **Given** any of these methods whose collection operation throws
- **When** the method rejects
- **Then** exactly one `logStorageEvent` call was made with `outcome: "error"`,
  the operation `name`, and the `collection`

#### Scenario: Telemetry on every path

- **Given** a read that passes `isEmpty`
- **When** it completes on the success, not-found, and error paths respectively
- **Then** each path emits exactly one `logStorageEvent` with the matching
  `outcome` (`success` / `not_found` / `error`) and stable `name` + `collection`
