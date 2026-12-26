# encounter-management-ui Specification

## Purpose

To be written (TOOLS-16 task 7).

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

### Requirement: Performance

#### Scenario: Layout stability

- **Given** a user is viewing a list of 50 encounters
- **When** they click "Edit" on the 25th encounter
- **Then** only the 25th encounter card is re-rendered into an editor, without causing the entire list of 50 items to unmount/remount (React `key` stability)

### Requirement: Security

> If access-control rejections are already fully specified by functional scenarios above, replace the scenario below with a cross-reference: "See functional scenarios: [scenario name(s)]". Only add a distinct scenario here if there is a security property not expressed by the functional requirements (e.g., audit log written, token not leaked in error body).

#### Scenario: Access control

- **Given** a non-DM user viewing a campaign encounter
- **When** they attempt to edit an encounter
- **Then** the UI does not show the "Edit" button (existing functionality, unmodified)

### Requirement: Reliability

#### Scenario: Recovery behavior

- **Given** an error occurs while saving an inline encounter
- **When** the network request fails
- **Then** the inline editor remains visible and displays the error message without replacing the entire list
