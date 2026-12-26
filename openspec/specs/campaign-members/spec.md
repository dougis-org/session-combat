# campaign-members Specification

## Purpose

Defines the `CampaignMember` model, `MEMBER_ROLES` enum, MongoDB uniqueness index, `DuplicateMemberError`, core membership persistence operations (`addMember`, `listMembersForCampaign`), and automatic DM membership seeding on campaign creation.

## Requirements

### Requirement: CampaignMember type and role enum

The system SHALL define a `CampaignMember` type with fields `id`, `campaignId`, `userId`, `role` (constrained to `MEMBER_ROLES`), `status`, and `history` (`MemberHistoryEntry[]`). The system SHALL export `MEMBER_ROLES = ['dm', 'player'] as const` and derive `MemberRole` from it.

#### Scenario: Valid role values

- **Given** the `MEMBER_ROLES` const tuple
- **When** a value is tested against `MemberRole`
- **Then** only `'dm'` and `'player'` are valid; any other string is a TypeScript type error

### Requirement: `campaignMembers` unique compound index

The system SHALL create a unique index on `{ campaignId: 1, userId: 1 }` in the `campaignMembers` MongoDB collection during `initializeDatabase()`.

#### Scenario: Index enforces uniqueness

- **Given** a `campaignMembers` record exists for `(campaignId=C, userId=U)`
- **When** a second insert is attempted with the same `(campaignId=C, userId=U)`
- **Then** MongoDB rejects the insert with a duplicate key error (code 11000)

#### Scenario: Index allows same user in different campaigns

- **Given** a member record for `(campaignId=C1, userId=U)`
- **When** a record is inserted for `(campaignId=C2, userId=U)`
- **Then** the insert succeeds

### Requirement: `DuplicateMemberError`

The system SHALL throw a `DuplicateMemberError` (extending `Error`, `name = 'DuplicateMemberError'`) when `addMember` is called with a `{ campaignId, userId }` pair that already exists. The error message SHALL include both the `campaignId` and `userId`.

#### Scenario: Typed error on duplicate

- **Given** user U is already a member of campaign C
- **When** `addMember({ campaignId: C, userId: U, ... })` is called
- **Then** a `DuplicateMemberError` is thrown (not a raw MongoError)

### Requirement: `storage.addMember`

The system SHALL provide `addMember(member: CampaignMember): Promise<void>` in `lib/storage/membershipRepo.ts` that inserts a new membership record into `campaignMembers`.

#### Scenario: Successful add

- **Given** no membership exists for `(campaignId, userId)`
- **When** `addMember` is called with a valid `CampaignMember`
- **Then** the record is persisted and `listMembersForCampaign(campaignId)` includes it

#### Scenario: Duplicate rejected

- **Given** a membership already exists for `(campaignId, userId)`
- **When** `addMember` is called with the same pair
- **Then** `DuplicateMemberError` is thrown

### Requirement: `storage.listMembersForCampaign`

The system SHALL provide `listMembersForCampaign(campaignId: string): Promise<CampaignMember[]>` in `lib/storage/membershipRepo.ts` that returns all membership records for a given campaign.

#### Scenario: Returns all members

- **Given** campaign C has members U1 (dm) and U2 (player)
- **When** `listMembersForCampaign(C)` is called
- **Then** both records are returned with correct fields

#### Scenario: Returns empty array for unknown campaign

- **Given** no members exist for campaign C
- **When** `listMembersForCampaign(C)` is called
- **Then** an empty array is returned

### Requirement: DM membership seeding on campaign creation

The system SHALL automatically create an `active` `dm` membership record for the campaign owner after a campaign and its default party are saved, recording `{ action: 'active', by: userId, at }` in `history`, and rolling back the party and campaign if seeding fails.

#### Scenario: Owner seeded as active DM

- **Given** an authenticated user U
- **When** `POST /api/campaigns` succeeds
- **Then** `listMembersForCampaign(newCampaignId)` returns one record with `userId: U`, `role: 'dm'`, `status: 'active'`, and an initial `history` entry

#### Scenario: Campaign rolled back on seed failure

- **Given** `addMember` throws unexpectedly after `saveCampaign` and `saveParty` succeed
- **When** the POST handler catches the error
- **Then** deletion of the default party and campaign is attempted and a 500 response is returned
