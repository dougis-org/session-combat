# parties Specification

## Purpose

To be written (TOOLS-16 task 7).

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

#### Scenario: Load parties by campaign latency

- **Given** a Campaign with 5 associated parties
- **When** `loadPartiesByCampaign` is called
- **Then** the parties are fetched using a single query (e.g., `$in` on `_id` or `id`) with no N+1 query penalty

### Requirement: Security

> If access-control rejections are already fully specified by functional scenarios above, replace the scenario below with a cross-reference: "See functional scenarios: [scenario name(s)]". Only add a distinct scenario here if there is a security property not expressed by the functional requirements (e.g., audit log written, token not leaked in error body).

#### Scenario: Access control

See functional scenarios: No net new access control rules are introduced; parties remain scoped to their owner's `userId`.

### Requirement: Reliability

#### Scenario: Recovery behavior

- **Given** a failure to load parties due to a malformed `partyIds` array
- **When** loading the campaign data
- **Then** the system safely ignores invalid IDs and returns the valid parties without crashing
