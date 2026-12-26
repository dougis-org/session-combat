# parties Specification

## Purpose

Defines the decoupled relationship between campaigns and parties, where campaigns reference participating parties via `partyIds`, preserve party documents on campaign deletion, and lazily migrate legacy `campaignId` links.

## Requirements

### Requirement: Campaign hosts Parties

The system SHALL allow a Campaign to track multiple participating parties through a `partyIds` reference array.

#### Scenario: Campaign tracks its parties

- **Given** an existing Campaign and an existing Party
- **When** the Party is added to the Campaign
- **Then** the Campaign's `partyIds` array contains the Party's ID, and the Party document itself is not modified with a `campaignId`

#### Scenario: Lazy Migration of Legacy Parties

- **Given** a Campaign with no `partyIds` initialized, and legacy Party documents containing this Campaign's `id` in their `campaignId` field
- **When** the Campaign's parties are requested via `loadPartiesByCampaign`
- **Then** the system falls back to querying the legacy `campaignId` field on the Party documents and returns those parties

### Requirement: Campaign deletion isolation

The system SHALL NOT delete Party documents when their hosting Campaign is deleted.

#### Scenario: Deleting a Campaign preserves its Parties

- **Given** a Campaign with one or more Parties participating
- **When** the Campaign is deleted by the DM
- **Then** the Campaign document and related session logs are deleted, but the Party documents remain in the database intact

### Requirement: Performance

The system SHALL fetch a campaign's associated parties using a single database query without N+1 queries.

#### Scenario: Load parties by campaign latency

- **Given** a Campaign with 5 associated parties
- **When** `loadPartiesByCampaign` is called
- **Then** the parties are fetched using a single query (e.g., `$in` on `_id` or `id`) with no N+1 query penalty

### Requirement: Security

The system SHALL scope party records to their owning user's `userId` for read, save, and delete operations.

#### Scenario: Access control

- **Given** a Party owned by a user
- **When** party load, save, or delete operations run for a different `userId`
- **Then** the operations remain scoped to the caller's `userId` and do not expose or modify another user's parties

### Requirement: Reliability

The system SHALL ignore invalid party IDs in a campaign's `partyIds` array and return valid parties without crashing.

#### Scenario: Recovery behavior

- **Given** a failure to load parties due to a malformed `partyIds` array
- **When** loading the campaign data
- **Then** the system safely ignores invalid IDs and returns the valid parties without crashing
