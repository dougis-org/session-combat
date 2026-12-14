## Purpose

Gives new Players a clear path from accepting an invitation to attaching a character, and surfaces form rules inline on auth pages.

## ADDED Requirements

### Requirement: Open Campaign link after accepting an invite

The system SHALL show an "Open Campaign →" link to `/campaigns/[id]` after a Player accepts an invitation on `/invitations` or `/campaigns`.

#### Scenario: Invitations accept shows link

- **Given** a pending invitation on `/invitations`
- **When** the player clicks Accept and it succeeds
- **Then** a link "Open Campaign →" with href `/campaigns/<id>` is shown

#### Scenario: Campaigns accept shows link

- **Given** an invited campaign card on `/campaigns`
- **When** the player accepts successfully
- **Then** a link "Open Campaign →" with href `/campaigns/<id>` is shown

### Requirement: Party membership guidance

The system SHALL show the heading "Assign Your Characters to This Party" in `PartyMembershipPanel`, and a "Create or Import Character" link to `/characters` when the player has no characters.

#### Scenario: Empty panel links to characters

- **Given** a player with zero characters and characters loaded
- **When** the panel renders
- **Then** the heading and a link to `/characters` are present

#### Scenario: Characters unavailable

- **Given** `charactersUnavailable` is true
- **When** the panel renders
- **Then** the error text is shown and no create link is shown

### Requirement: Player card quick links

The system SHALL render both Members (`/campaigns/[id]`) and Session Log (`/campaigns/[id]/sessions`) links on an active `PlayerCampaignCard`.

#### Scenario: Active player card links

- **Given** an active player card
- **When** it renders
- **Then** both links are present with the correct hrefs

### Requirement: Inline auth rules

The system SHALL show username rules on `/register` and a live password checklist on `/reset-password`.

#### Scenario: Register shows username rules

- **Given** the register page
- **When** it renders
- **Then** text describing 4–20 characters and letters, numbers, underscores, hyphens is visible

#### Scenario: Reset shows checklist updating live

- **Given** the reset-password form
- **When** the user types "Abcdef12"
- **Then** the length, lowercase, uppercase and number items are marked satisfied
