# encounter-management-ui Specification

## Purpose

Render encounter editing inline in place of the edited card while reserving the top-level editor for creating new encounters, with stable list keys, DM-only edit controls, and non-destructive save error recovery.

## Requirements

### Requirement: Inline Encounter Editing

The system SHALL render the `EncounterEditor` directly in place of the `EncounterCard` when a user edits an existing encounter.

#### Scenario: Editing an encounter opens the editor inline

- **Given** a user is viewing a list of encounters containing "Goblin Ambush"
- **When** the user clicks "Edit" on the "Goblin Ambush" encounter card
- **Then** the "Goblin Ambush" encounter card is replaced by the `EncounterEditor` in the exact same position within the list

#### Scenario: Canceling an edit restores the card

- **Given** a user is editing an encounter inline
- **When** the user clicks "Cancel" in the editor
- **Then** the editor is replaced by the original `EncounterCard`

#### Scenario: Saving an edit restores the card

- **Given** a user is editing an encounter inline
- **When** the user saves their changes
- **Then** the editor is replaced by the updated `EncounterCard`

### Requirement: Top-Level Editor

The system SHALL only render the top-level `EncounterEditor` when creating a new encounter.

#### Scenario: Creating a new encounter

- **Given** a user is viewing a list of encounters
- **When** the user clicks "Add New Encounter" or "Create New Encounter"
- **Then** the `EncounterEditor` appears at the top of the list, above the existing items

### Requirement: Encounter list key stability during inline edit

The system SHALL key each encounter row by `encounter.id` so toggling inline editing replaces only the targeted card without unmounting sibling rows.

#### Scenario: Layout stability

- **Given** a user is viewing a list of 50 encounters
- **When** they click "Edit" on the 25th encounter
- **Then** only the 25th encounter card is re-rendered into an editor, without causing the entire list of 50 items to unmount/remount (React `key` stability)

### Requirement: Encounter edit access control

The system SHALL hide the encounter Edit control from non-DM users viewing campaign encounters.

#### Scenario: Access control

- **Given** a non-DM user viewing a campaign encounter
- **When** they view the encounter card
- **Then** the UI does not show the "Edit" button

### Requirement: Inline encounter save error recovery

The system SHALL keep the inline `EncounterEditor` visible and display an error message when saving an encounter fails.

#### Scenario: Recovery behavior

- **Given** an error occurs while saving an inline encounter
- **When** the network request fails
- **Then** the inline editor remains visible and displays the error message without replacing the entire list
