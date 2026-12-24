## Purpose

Party reads and edits reflect the live link held in `campaign.partyIds`.

## ADDED Requirements

### Requirement: Party responses carry the live campaign link

The party list, get, create and update responses SHALL set `campaignId` from the campaign whose `partyIds` contains the party, falling back to the stored `campaignId` only for a campaign without a `partyIds` array.

#### Scenario: Linked party is listed with its campaign

- **WHEN** a party is in campaign C's `partyIds` and has no stored `campaignId`
- **THEN** `GET /api/parties` returns it with `campaignId` equal to C

#### Scenario: Unmigrated campaign uses the stored value

- **WHEN** campaign C has no `partyIds` array and the party stores `campaignId` C
- **THEN** the party is returned with `campaignId` C

#### Scenario: Stale stored value is dropped

- **WHEN** the stored `campaignId` names a deleted campaign, or one whose `partyIds` does not contain the party
- **THEN** the response has no `campaignId`

#### Scenario: Several campaigns reference one party

- **WHEN** more than one campaign contains the party
- **THEN** `campaignId` is the stored value if it is one of them, otherwise the lowest campaign id

### Requirement: Edits preserve the campaign link

Saving a party SHALL NOT change its campaign link unless the user changes the campaign selection.

#### Scenario: Rename keeps the link

- **WHEN** the user renames a linked party without touching the campaign selector
- **THEN** the request omits `campaignId` and the party remains in the campaign's `partyIds`

#### Scenario: Selecting None unlinks

- **WHEN** the user changes the selector to "None" and saves
- **THEN** the party is removed from the campaign's `partyIds`

### Requirement: Unlinked parties can be reported without writes

The system SHALL provide an operator script that lists parties no campaign references and campaigns with no party, per user, and modifies no data.

#### Scenario: Report lists candidates

- **WHEN** a user has an unreferenced party and a campaign with no party
- **THEN** the report lists both under that user as candidates and performs no write

### Requirement: Legacy migration preserves concurrent links

Writing a migrated `partyIds` list SHALL apply only while the campaign has no `partyIds` array.

#### Scenario: Campaign migrated by another request

- **WHEN** another request creates `partyIds` between the read and the write
- **THEN** the existing list is kept, and an add or remove is applied to it

### Requirement: Default-party backfill follows the live link

The default-party backfill SHALL treat `campaign.partyIds` as authoritative when present, and SHALL link any party it creates there. It SHALL skip campaigns created within the last five minutes, and SHALL NOT leave a reference to a party it removes. This supersedes the `scripts` capability where that requires setting `campaignId` or leaving the campaign unmodified.

#### Scenario: Party linked through partyIds

- **WHEN** a campaign's `partyIds` names an existing party
- **THEN** no party is created

#### Scenario: Migrated campaign without a party

- **WHEN** a campaign's `partyIds` names no existing party
- **THEN** a "Main Party" is created and added to `partyIds`, without `campaignId`

#### Scenario: Unmigrated campaign without a party

- **WHEN** a campaign has no `partyIds` array and no party stores its id
- **THEN** a "Main Party" is created and becomes the campaign's `partyIds`, without `campaignId`

### Requirement: Link derivation is bounded

Deriving links for a party list SHALL use a number of database queries that does not grow with the number of parties.

#### Scenario: Many parties

- **WHEN** 1 party or 50 parties are listed
- **THEN** the same number of queries is issued
