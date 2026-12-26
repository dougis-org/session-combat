# dashboard Specification

## Purpose

Render the Active Campaigns dashboard section at the top of `/campaigns` with linked party sub-cards grouped into Player Characters and Travelling NPCs & Companions, and fetch campaigns, parties, characters, and global templates in parallel on page load.

## Requirements

### Requirement: Active Campaigns dashboard section

The system SHALL render an Active Campaigns section at the top of `/campaigns`, above the existing management list, containing one campaign card per campaign where `active === true`.

#### Scenario: Multiple active campaigns shown

- **Given** the user has two campaigns with `active: true` and one with `active: false`
- **When** the user visits `/campaigns`
- **Then** two campaign cards are rendered in the Active Campaigns section and zero cards for the inactive campaign

#### Scenario: No active campaigns — CTA card

- **Given** the user has no campaigns with `active: true`
- **When** the user visits `/campaigns`
- **Then** the Active Campaigns section renders a single CTA card with text directing the user to mark a campaign active or create one, and no campaign cards are rendered

#### Scenario: Existing management list unchanged

- **Given** any state of active/inactive campaigns
- **When** the user visits `/campaigns`
- **Then** the existing campaign management list (all campaigns, create/edit/delete, catalog) is visible below the dashboard section and fully functional

### Requirement: Party sub-cards with member grouping

The system SHALL render a party sub-card for each party linked to the active campaign, showing active members (`members.filter(m => !m.leftAt)`) split into Player Characters and Travelling NPCs & Companions sections. Sections with zero members are hidden.

#### Scenario: Members split by characterType

- **Given** a party with two members where `characterType === 'character'` and one member where `characterType === 'npc'`
- **When** the party sub-card renders
- **Then** the Player Characters section shows two `CharacterRosterCard` entries and the Travelling NPCs & Companions section shows one entry

#### Scenario: Departed members excluded

- **Given** a party with one active member (`leftAt` undefined) and one departed member (`leftAt` set)
- **When** the party sub-card renders
- **Then** only the active member appears; the departed member is not rendered

#### Scenario: PC section hidden when no PCs

- **Given** a party with only NPC members (all `characterType === 'npc'`)
- **When** the party sub-card renders
- **Then** the Player Characters section is not rendered; only the Travelling NPCs & Companions section is visible

### Requirement: campaigns page data fetching

The system SHALL fetch campaigns, parties, and characters in parallel on page load rather than fetching only campaigns and templates sequentially.

#### Scenario: All three fetches fire in parallel

- **Given** the user visits `/campaigns`
- **When** the page mounts
- **Then** `fetch('/api/campaigns')`, `fetch('/api/parties')`, `fetch('/api/characters')`, and `fetch('/api/campaigns/global')` are all initiated before any one resolves
