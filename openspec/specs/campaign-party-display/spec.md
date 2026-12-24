# campaign-party-display Specification

## Purpose

Campaign pages tell members which party belongs to the campaign.

## Requirements

### Requirement: Campaign header names the linked party

The campaign layout SHALL show the names of the campaign's linked parties beside the campaign name on every campaign tab.

#### Scenario: One linked party

- **WHEN** an active member opens any tab of a campaign with the party "Main Party"
- **THEN** the header shows "Party: Main Party"

#### Scenario: Several linked parties

- **WHEN** the campaign has parties "A" and "B"
- **THEN** the header shows "Parties: A, B"

#### Scenario: No party, DM viewer

- **WHEN** the DM opens a campaign with no linked party
- **THEN** the header shows "No party linked" with a link to `/parties`

#### Scenario: No party, player viewer

- **WHEN** a player opens a campaign with no linked party
- **THEN** no party text is shown

#### Scenario: Party fetch fails

- **WHEN** `GET /api/campaigns/{id}/parties` fails
- **THEN** the campaign name and tabs render and no party text is shown
