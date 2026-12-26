# campaign-party-association Specification

## Purpose

Defines how parties associate with campaigns via an optional `campaignId` API/UI field backed by `campaign.partyIds`, including the party form campaign selector, dangling reference handling, and DM authorization checks.

## Requirements

### Requirement: Party can be associated with a campaign

The system SHALL allow a party to be associated with a campaign via `campaignId` in party create and update requests (stored in `campaign.partyIds` and projected onto party responses) when the caller is an active DM of that campaign.

#### Scenario: Creating a party with a campaignId

- **Given** an authenticated user who is an active DM of an existing campaign
- **When** they POST a party with `{ name, campaignId: "<campaign-id>" }`
- **Then** the party is linked in the campaign's `partyIds` and the response includes `campaignId`

#### Scenario: Creating a party without a campaignId

- **Given** an authenticated user
- **When** they create a party without a `campaignId`
- **Then** the party is created successfully; `campaignId` is absent or `undefined` on the returned object

#### Scenario: Updating a party to associate it with a campaign

- **Given** an authenticated user who is an active DM of a campaign with an existing party
- **When** they PUT the party with `campaignId` set
- **Then** the party is linked to the new campaign and the response includes the updated `campaignId`

#### Scenario: Deleting a campaign does not delete associated parties

- **Given** a party associated with an existing campaign
- **When** the campaign is deleted
- **Then** the party still exists and is returned without a `campaignId` once the campaign is gone

### Requirement: Parties UI shows campaign selector

The system SHALL display a campaign selector (dropdown or similar) in the party create and edit forms.

#### Scenario: Campaign selector shows all user campaigns

- **Given** an authenticated user with two campaigns and the parties create/edit form open
- **When** they view the campaign selector
- **Then** both campaigns are listed as options, plus a "None" / no-campaign option

#### Scenario: Party with deleted campaign displays gracefully

- **Given** a party whose `campaignId` references a deleted campaign
- **When** the party is displayed in the UI
- **Then** the campaign field shows "No Campaign" (or equivalent) rather than an error

### Requirement: Party model includes optional campaignId

The `Party` interface SHALL include an optional `campaignId?: string` field.

#### Scenario: Existing parties without campaignId remain valid

- **Given** existing party documents in MongoDB that have no `campaignId` field
- **When** they are loaded via `storage.loadParties`
- **Then** they are returned without error; `campaignId` is `undefined`

### Requirement: Reliability

The system SHALL load parties without error when a stored `campaignId` references a campaign that no longer exists, treating the link as unresolved.

#### Scenario: Dangling campaignId handled without error

- **Given** a party with a `campaignId` that no longer exists in the campaigns collection
- **When** the parties API or UI fetches the party
- **Then** no error is thrown; the party loads normally with `campaignId` treated as unresolved

### Requirement: Security

The system SHALL reject attempts to associate a party with a campaign for which the caller is not an active DM, returning HTTP `403`.

#### Scenario: Users cannot associate a party with another user's campaign

- **Given** user A owns campaign X; user B owns a party and is not an active DM of campaign X
- **When** user B tries to set `campaignId` to campaign X's ID
- **Then** the API rejects the association with HTTP `403` and never exposes campaign X's data to user B
