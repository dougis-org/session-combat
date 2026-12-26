# character-ui Specification

## Purpose

Defines the compact character list cards with inline stat-block disclosure, dedicated `/characters/[id]` detail and edit view, collapsed-card rendering efficiency, and invalid-ID error handling.

## Requirements

### Requirement: Character Card Expansion

The system SHALL allow users to toggle the display of full character details inline within the character listing via the "Stat Block" disclosure control.

#### Scenario: Expanding character details

- **Given** a user is viewing the character list
- **When** the user clicks the "Stat Block" disclosure toggle on a collapsed character card
- **Then** the card expands to show the full `CreatureStatBlock` for that character
- **And** the disclosure control reflects the expanded state

#### Scenario: Collapsing character details

- **Given** a user has expanded a character card
- **When** the user clicks the "Stat Block" disclosure toggle again
- **Then** the card collapses to hide the `CreatureStatBlock`
- **And** the disclosure control reflects the collapsed state

### Requirement: Dedicated Character Detail View

The system SHALL provide a dedicated route to view and edit a single character.

#### Scenario: Navigating to detail view

- **Given** a user is viewing the character list
- **When** the user clicks on a character's name or the "View Character" link
- **Then** the user is navigated to `/characters/[id]`
- **And** the page displays the full stats for that specific character

#### Scenario: Editing from detail view

- **Given** a user is on the `/characters/[id]` page
- **When** the user clicks "Edit" and submits changes
- **Then** the character is updated via the API and the view reflects the new data

### Requirement: Character Listing Display

The system SHALL display a compact summary of each character by default rather than the full stat block.

#### Scenario: Viewing default character list

- **Given** a user navigates to `/characters`
- **When** the page loads
- **Then** each character card displays only the name, class/level, race, HP, and AC
- **And** the full `CreatureStatBlock` is hidden by default

### Requirement: Character list collapsed-card rendering performance

The character list SHALL omit `CreatureStatBlock` DOM nodes for collapsed cards on initial render to keep time-to-interactive fast.

#### Scenario: Client-side rendering efficiency

- **Given** a user with 50 characters
- **When** navigating to the `/characters` list
- **Then** the initial render omits the complex `CreatureStatBlock` DOM nodes for all collapsed cards, improving time-to-interactive.

### Requirement: Character detail invalid-ID reliability

The `/characters/[id]` page SHALL display a "Character not found" error state instead of crashing when given an invalid or missing character ID.

#### Scenario: Graceful handling of invalid character ID

- **Given** a user navigates to `/characters/invalid-id`
- **When** the page attempts to fetch the character
- **Then** the page displays a "Character not found" error state rather than crashing.
