# encounter-editor Specification

## Purpose

Provide the `EncounterEditor` component as a named export from `app/encounters/EncounterEditor.tsx` with unit test coverage for creating and editing encounters.

## Requirements

### Requirement: EncounterEditor component and unit test coverage

The system SHALL provide `EncounterEditor` as a named export from `app/encounters/EncounterEditor.tsx` with unit tests covering rendering, field pre-population, save and cancel callbacks, monster list display, and the Add Combatant button.

#### Scenario: Shows "Create Encounter" title when isNew is true

- **Given** `EncounterEditor` is rendered with `isNew={true}`
- **When** the component mounts
- **Then** a heading containing "Create Encounter" is present in the DOM

#### Scenario: Shows "Edit Encounter" title when isNew is false

- **Given** `EncounterEditor` is rendered with `isNew={false}`
- **When** the component mounts
- **Then** a heading containing "Edit Encounter" is present in the DOM

#### Scenario: Name and description fields are pre-populated from encounter prop

- **Given** an encounter with `name: "Goblin Ambush"` and `description: "Roadside attack"` is passed
- **When** the component mounts
- **Then** the name input has value "Goblin Ambush" and the description textarea has value "Roadside attack"

#### Scenario: Save button is disabled when name is empty

- **Given** an encounter with an empty name is passed
- **When** the component renders
- **Then** the "Save Encounter" button is disabled

#### Scenario: Save button is enabled when name is non-empty

- **Given** an encounter with a non-empty name is passed
- **When** the component renders
- **Then** the "Save Encounter" button is enabled

#### Scenario: Clicking Save calls onSave with the merged encounter shape

- **Given** a name and description are displayed, and `onSave` is a spy
- **When** the user clicks the Save Encounter button
- **Then** `onSave` is called once with an object containing the current `name`, `description`, and `monsters`

#### Scenario: Clicking Cancel calls onCancel

- **Given** `onCancel` is a spy
- **When** the user clicks the Cancel button
- **Then** `onCancel` is called once

#### Scenario: Shows empty monster list state

- **Given** an encounter with `monsters: []`
- **When** the component mounts
- **Then** "No monsters added yet." text is present

#### Scenario: Shows monster rows when monsters are present

- **Given** an encounter with one or more monsters
- **When** the component mounts
- **Then** each monster's name is visible and Edit and Delete buttons are present per monster

#### Scenario: Add Combatant button is present

- **Given** `EncounterEditor` is rendered
- **When** the component mounts
- **Then** a button labeled "Add Combatant" is present in the DOM
