## Purpose

Defines which campaign data and UI are visible to DMs versus Players so DM-private information and DM-only tools never reach non-DM viewers.

## ADDED Requirements

### Requirement: DM notes are stripped for non-DM callers

The system SHALL omit `notes` from `GET /api/campaigns/[id]` responses when the caller's active membership role is not `dm`.

#### Scenario: Player GET omits notes

- **Given** a campaign with non-empty `notes` and an active `player` member
- **When** the player calls `GET /api/campaigns/[id]`
- **Then** the response is 200 and the JSON has no `notes` key

#### Scenario: Campaign list omits notes for non-DM campaigns

- **Given** a user who is DM of one campaign and a player (active or invited) in another, both with non-empty `notes`
- **When** the user calls `GET /api/campaigns`
- **Then** the DM campaign includes `notes` and the player/invited campaigns have no `notes` key

#### Scenario: DM GET includes notes

- **Given** the same campaign and its DM
- **When** the DM calls `GET /api/campaigns/[id]`
- **Then** the response includes the stored `notes` value

### Requirement: Prompt Builder is DM-only

The system SHALL hide the Prompts tab and block the Prompts page for non-DM viewers.

#### Scenario: Prompts tab hidden for player

- **Given** a player viewing `/campaigns/[id]`
- **When** the tab nav renders
- **Then** no "Prompts" link is present

#### Scenario: Prompts page blocks player

- **Given** a player navigates to `/campaigns/[id]/prompts`
- **When** role loading completes
- **Then** a DM-only notice is shown, the Prompt Builder form is not rendered, and the campaign context is not fetched

#### Scenario: DM sees Prompts

- **Given** a DM
- **When** the nav and prompts page render
- **Then** the Prompts tab is present and the Prompt Builder renders

### Requirement: Empty states match viewer role

The system SHALL show DM-oriented empty-state copy only to DMs on `/campaigns`, `/campaigns/[id]/sessions` and `/campaigns/[id]/encounters`, and SHALL NOT show it while the role is loading.

#### Scenario: Player sessions empty

- **Given** a player and a campaign with no sessions
- **When** the sessions page finishes loading
- **Then** "Add your first session above." is absent and a Player message is shown

#### Scenario: DM sessions empty

- **Given** a DM and no sessions
- **When** the page loads
- **Then** "Add your first session above." is shown

#### Scenario: Player encounters empty

- **Given** a player and no linked encounters
- **When** the encounters page loads
- **Then** "Link an existing encounter or create a new one" is absent and a Player message is shown

#### Scenario: Pure player campaigns page

- **Given** a user whose only campaigns are player memberships
- **When** `/campaigns` loads
- **Then** the DM "Active Campaigns" empty CTA is not rendered
