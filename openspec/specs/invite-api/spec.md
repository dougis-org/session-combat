# invite-api Specification

## Purpose

Defines the membership status model, transition history, storage operations, and `POST /api/campaigns/[id]/members` endpoint used by DMs to invite and re-invite users to a campaign.

## Requirements

### Requirement: `MemberStatus` values `"invited"` and `"removed"`

The system SHALL define `MemberStatus` as `"active" | "invited" | "declined" | "removed"`.

#### Scenario: All status values are valid TypeScript

- **Given** `lib/types.ts` exports `MemberStatus`
- **When** a variable is assigned each of `"active"`, `"invited"`, `"declined"`, `"removed"`
- **Then** TypeScript compilation succeeds with no type errors

### Requirement: `MemberHistoryEntry` interface

The system SHALL export `MemberHistoryEntry` with fields `action: MemberStatus`, `by: string`, `at: Date`.

#### Scenario: History entry shape is correct

- **Given** a `MemberHistoryEntry` object
- **When** all three fields are present with correct types
- **Then** TypeScript accepts the value without error

### Requirement: `CampaignMember` — history replaces flat fields

The system SHALL store membership transitions in `history: MemberHistoryEntry[]` and SHALL NOT include `invitedBy`, `invitedAt`, or `respondedAt` as top-level fields.

#### Scenario: DM owner seed populates history

- **Given** a new campaign is created
- **When** `storage.addMember` is called for the DM owner
- **Then** the stored document has `status: "active"` and `history` containing one entry `{ action: "active", by: <dmUserId>, at: <Date> }`, with no `invitedBy`, `invitedAt`, or `respondedAt` fields

### Requirement: `storage.updateMemberStatus`

The system SHALL atomically update `status` and append a `MemberHistoryEntry` to `history` in a single `updateOne` call when `updateMemberStatus(campaignId, userId, status, actorId)` is invoked.

#### Scenario: Status and history updated atomically

- **Given** a `CampaignMember` document exists with `status: "declined"`
- **When** `updateMemberStatus(campaignId, userId, "invited", dmId)` is called
- **Then** the document's `status` field is `"invited"` and `history` has a new tail entry `{ action: "invited", by: dmId, at: <Date> }`, and the previous history entries are preserved

#### Scenario: No-op if member not found

- **Given** no `CampaignMember` exists for the given `campaignId` / `userId` pair
- **When** `updateMemberStatus` is called
- **Then** the call completes without error and no document is modified

### Requirement: `POST /api/campaigns/[id]/members` — successful invite

The system SHALL create a new `CampaignMember` with `status: "invited"` and a single history entry when a DM invites a valid, uninvited user.

#### Scenario: Successful new invite

- **Given** an authenticated user who is an `active` DM of campaign `[id]`
- **When** they POST `{ userId: "<targetId>" }` where `targetId` ≠ callerId and target has no existing membership
- **Then** the response is `201` with body `{ id: "<memberId>", status: "invited" }`, and a `CampaignMember` is persisted with `status: "invited"` and `history: [{ action: "invited", by: <callerId>, at: <Date> }]`

### Requirement: `POST /api/campaigns/[id]/members` — re-invite (upsert)

The system SHALL reset a `declined` or `removed` member back to `invited` status (appending a new history entry) when a DM re-invites them.

#### Scenario: Re-invite a declined member

- **Given** an authenticated DM and an existing member with `status: "declined"`
- **When** the DM POSTs `{ userId: "<targetId>" }`
- **Then** the response is `201` with body `{ id: "<memberId>", status: "invited" }`, and the member document's `status` is `"invited"` with a new history entry appended

#### Scenario: Re-invite a removed member

- **Given** an authenticated DM and an existing member with `status: "removed"`
- **When** the DM POSTs `{ userId: "<targetId>" }`
- **Then** the response is `201` with body `{ id: "<memberId>", status: "invited" }`, and the member document's `status` is `"invited"` with a new history entry appended

### Requirement: `POST /api/campaigns/[id]/members` — guard: non-DM rejected

The system SHALL reject invite attempts by users who are not an `active` DM of the campaign.

#### Scenario: Caller is not a member of the campaign

- **Given** an authenticated user with no membership in campaign `[id]`
- **When** they POST `{ userId: "<targetId>" }`
- **Then** the response is `403 Forbidden`

#### Scenario: Caller is a player (not DM)

- **Given** an authenticated user who is an `active` member with `role: "player"`
- **When** they POST `{ userId: "<targetId>" }`
- **Then** the response is `403 Forbidden`

#### Scenario: Unauthenticated request

- **Given** no authentication token
- **When** a POST is made to the endpoint
- **Then** the response is `401 Unauthorized`

### Requirement: `POST /api/campaigns/[id]/members` — guard: self-invite rejected

The system SHALL reject requests where the `userId` in the body matches the authenticated caller's userId.

#### Scenario: Self-invite rejected

- **Given** an authenticated DM
- **When** they POST `{ userId: "<their own userId>" }`
- **Then** the response is `400 Bad Request`

### Requirement: `POST /api/campaigns/[id]/members` — guard: duplicate rejected

The system SHALL reject invite attempts targeting a user who already has `active` or `invited` membership.

#### Scenario: Already-active member rejected

- **Given** an authenticated DM and a target user with `status: "active"` in the campaign
- **When** the DM POSTs `{ userId: "<targetId>" }`
- **Then** the response is `409 Conflict`

#### Scenario: Already-invited member rejected

- **Given** an authenticated DM and a target user with `status: "invited"` in the campaign
- **When** the DM POSTs `{ userId: "<targetId>" }`
- **Then** the response is `409 Conflict`

### Requirement: `POST /api/campaigns/[id]/members` — guard: missing body field

The system SHALL reject requests with a missing or non-string `userId` field.

#### Scenario: Missing userId

- **Given** an authenticated DM
- **When** they POST `{}` or an empty body
- **Then** the response is `400 Bad Request`

### Requirement: `storage.addMember` — callers pass `history`

The system SHALL require all `addMember` callers to supply a populated `history: MemberHistoryEntry[]` array. The `invitedBy`, `invitedAt`, and `respondedAt` fields SHALL NOT be passed.

#### Scenario: Campaign creation seeds DM with history

- **Given** the campaign creation handler at `app/api/campaigns/route.ts`
- **When** a new campaign is created
- **Then** `addMember` is called with `history: [{ action: "active", by: <userId>, at: <Date> }]` and no `invitedBy` / `invitedAt` fields

### Requirement: Reliability

The system SHALL handle concurrent duplicate invite requests without data corruption by returning `409 Conflict` when a duplicate membership error occurs.

#### Scenario: Concurrent duplicate invite race

- **Given** two simultaneous invite requests for the same `(campaignId, userId)` pair, neither member existing yet
- **When** both reach `addMember` after `getMember` returned null
- **Then** one succeeds with `201`; the other receives a `DuplicateMemberError` which the route maps to `409`; no data corruption occurs

### Requirement: Operability

The system SHALL return `500` on unexpected storage errors during invite handling, log the error server-side, and omit internal details from the response body.

#### Scenario: Storage error surfaces as 500

- **Given** an authenticated DM with a valid request
- **When** the storage layer throws an unexpected error
- **Then** the response is `500`; the error is logged server-side; no internal details are leaked in the response body
