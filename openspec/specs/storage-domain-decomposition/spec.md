# storage-domain-decomposition Specification

## Purpose

Defines how the monster-template, campaign-template, campaign and campaign-membership storage methods are split into repo modules that callers import. It also fixes their error contract: a database failure rejects with a typed error, and access checks do not report an outage as not-found.

## Requirements

### Requirement: Campaign and template domain methods live in per-domain repos

The system SHALL implement the monster-template, campaign-template, campaign,
and campaign-membership storage methods in dedicated modules
`lib/storage/monsterTemplateRepo.ts`, `lib/storage/campaignTemplateRepo.ts`,
`lib/storage/campaignRepo.ts`, and `lib/storage/membershipRepo.ts`, with each
database operation wrapped in `runStorageOp`.

#### Scenario: Method resolves through its domain repo

- **Given** a caller invokes `storage.loadCampaigns(userId)`
- **When** the call executes
- **Then** it delegates to `campaignRepo.loadCampaigns`, which reads the
  user's memberships and the matching `campaigns` inside a single `runStorageOp`
  call and resolves to campaigns annotated with `memberRole` and `memberStatus`

#### Scenario: Every method is defined in its repo

- **Given** the storage modules
- **When** the module boundaries are inspected
- **Then** `loadMonsterTemplates`, `loadGlobalMonsterTemplates`,
  `loadAllMonsterTemplates`, `saveMonsterTemplate`, `deleteMonsterTemplate`,
  `monsterExistsByNameAndSource`, `findMonsterByNameAndSource`,
  `loadGlobalCampaignTemplates`, `loadGlobalCampaignTemplateById`,
  `saveCampaignTemplate`, `deleteCampaignTemplate`, `loadCampaigns`,
  `loadCampaignById`, `saveCampaign`, `deleteCampaign`,
  `setActiveCampaignSession`, `claimActiveCampaignSession`,
  `loadCampaignByIdAny`, `getCampaignsByIds`,
  `addMember`, `updateMemberStatus`, `listMembersForCampaign`, `getMember`,
  `listInvitationsForUser`, `getUserById`, and `getUsersByIds` are each defined
  in one of the four repo modules, and `lib/storage.ts` holds only a delegation
  to each

#### Scenario: Cross-repo helper calls stay within the repo layer

- **Given** `monsterTemplateRepo.loadGlobalMonsterTemplates` needs user-scoped
  template loading
- **When** it runs
- **Then** it calls `loadMonsterTemplates(GLOBAL_USER_ID)` via a direct
  sibling-function reference, not via the `storage` facade, so no
  `repo -> lib/storage -> repo` import cycle is created

### Requirement: Public storage facade shape is preserved

The system SHALL keep every monster-template, campaign-template, campaign and
campaign-membership repo method accessible as `storage.<name>` on the `storage`
object exported from `lib/storage.ts`, with an identical TypeScript signature.

#### Scenario: Facade methods delegate to the repos

- **Given** the `storage` object exported by `lib/storage.ts`
- **When** one of these methods is called through it
- **Then** the call returns the result of the repo function of the same name

#### Scenario: Facade method list is pinned by a test

- **Given** `tests/unit/lib/storage/facadeShape.test.ts`
- **When** one of the 26 named methods is missing from `storage`, or the total
  number of facade keys changes without updating the test
- **Then** the test fails

### Requirement: Campaign and template storage failures surface as StorageError

The system SHALL, for every monster-template,
campaign-template, campaign, and campaign-membership method, reject with a `StorageError`
(logged via `logStorageEvent` with `outcome: "error"`) when the underlying
MongoDB operation throws, instead of catching the error and returning a
sentinel value. Duplicate-key failures in `addMember` are the exception: they
reject with `DuplicateMemberError`.

#### Scenario: Database failure during a campaign read

- **Given** `campaignRepo.loadCampaigns` and a `campaigns` collection query that
  rejects with a driver error
- **When** `storage.loadCampaigns(userId)` is awaited
- **Then** it rejects with a `StorageError` whose `op` is `"loadCampaigns"` and
  `collection` is `"campaigns"`, the original error is available as
  `error.cause`, and one `logStorageEvent` call with `outcome: "error"` was made

#### Scenario: Reads do not return an empty value on failure

- **Given** `loadMonsterTemplates`, `loadAllMonsterTemplates`,
  `monsterExistsByNameAndSource`, `findMonsterByNameAndSource`,
  `loadGlobalCampaignTemplates`, `loadGlobalCampaignTemplateById`,
  `loadCampaigns`, `loadCampaignById`, and `listMembersForCampaign`
- **When** each is invoked while its collection query rejects
- **Then** each rejects with `StorageError` and none returns `[]`, `null`, or
  `false`

### Requirement: Empty and not-found results do not throw

The system SHALL treat a successful query that returns no rows or no matching
document as a normal non-throwing result: `[]` for list methods, `null` for
single-record lookups, and the natural boolean for existence checks.

#### Scenario: Campaign has no members

- **Given** a `campaignMembers` collection with no documents for `campaignId`
- **When** `storage.listMembersForCampaign(campaignId)` is awaited
- **Then** it resolves to `[]` without throwing, and `logStorageEvent` records
  `outcome: "not_found"`

#### Scenario: Monster does not exist

- **Given** no `monsterTemplates` document matches the name/source
- **When** `storage.monsterExistsByNameAndSource(name, source)` is awaited
- **Then** it resolves to `false` without throwing

### Requirement: Campaign access checks do not mask storage failures as not-found

The system SHALL propagate a `StorageError` raised by `membershipRepo.getMember` out of
`assertCampaignAccess` rather than converting it to a "Campaign not found"
(HTTP 404) response.

#### Scenario: Database outage during an access check

- **Given** `lib/utils/campaign.ts` `assertCampaignAccess(campaignId, userId)`
  and `membershipRepo.getMember` rejecting with a `StorageError`
- **When** a campaign-scoped route handler calls `assertCampaignAccess`
- **Then** the `StorageError` propagates unhandled through `assertCampaignAccess`
  (it does not return the 404 `notFound()` response), the route responds
  HTTP 500, and the `StorageError` is logged

#### Scenario: Member genuinely absent

- **Given** `membershipRepo.getMember` resolves to `null` (no membership row)
- **When** `assertCampaignAccess` runs
- **Then** it returns the HTTP 404 `notFound()` response

### Requirement: Storage God Object Callers for Campaign methods

The system SHALL decouple callers from the `storage` facade: application code and
scripts that need campaign data SHALL import the `campaignRepo` module directly.

#### Scenario: Application paths use the campaign repo

- **Given** an API route or script that requires campaign data (e.g.
  `/api/campaigns`)
- **When** it loads, saves, or deletes campaign data
- **Then** it calls the `campaignRepo` methods, not the facade

#### Scenario: Tests mock the campaign repo

- **Given** a test suite for a file that uses campaign methods
- **When** it replaces campaign storage with a mock
- **Then** it uses `jest.mock("@/lib/storage/campaignRepo")`

#### Scenario: No facade campaign calls remain in application source

- **Given** the source under `app/`, `lib/` and `scripts/`
- **When** it is searched for calls to `storage.loadCampaigns`,
  `storage.loadCampaignById`, `storage.saveCampaign`, `storage.deleteCampaign`,
  `storage.setActiveCampaignSession`, `storage.claimActiveCampaignSession`,
  `storage.loadCampaignByIdAny`, and `storage.getCampaignsByIds`
- **Then** no call is found

### Requirement: Security of campaign and template storage errors

A `StorageError` raised by any monster-template, campaign-template, campaign or
campaign-membership method SHALL expose only the operation name and collection
name in its `message`; raw driver text, connection strings, and credentials MUST
remain confined to `error.cause` and server-side logs.

#### Scenario: Error message does not leak infrastructure detail

- **Given** any of these methods rejecting with `StorageError`
- **When** the `StorageError.message` is inspected
- **Then** it contains only the operation name and collection name — no
  connection string, credentials, or raw driver text (raw detail remains only in
  `error.cause` and server-side logs)

### Requirement: Campaign and template operations emit one telemetry event

Each database operation in these repos SHALL emit exactly one `logStorageEvent`:
`outcome: "error"` when it throws, otherwise `success` or `not_found`.
`loadAllMonsterTemplates` runs two reads, so it SHALL emit one event for each
read and none of its own.

#### Scenario: Failure is observable

- **Given** any of these database operations throws
- **When** the method rejects
- **Then** exactly one `logStorageEvent` call was made for that operation with
  `outcome: "error"`, the operation `name`, and the `collection`, so an outage is
  visible in telemetry rather than silently absorbed

#### Scenario: Telemetry on every path

- **Given** a read that passes `isEmpty`
- **When** it completes on the success, not-found, and error paths respectively
- **Then** each path emits exactly one `logStorageEvent` with the matching
  `outcome` (`success` / `not_found` / `error`) and stable `name` + `collection`
