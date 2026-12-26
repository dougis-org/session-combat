# lair-actions-slot Specification

## Purpose

Defines the `LairActionsSlot` component's inactive pill and active expanded panel rendering, charge restoration, and next-turn callback behavior.

## Requirements

### Requirement: LairActionsSlot renders inactive pill

The system SHALL render a compact pill with the lair combatant's name and initiative when `isActive` is false.

#### Scenario: Inactive pill shows name and initiative

- **Given** a combatant with `name: "Ancient Dragon"`, `initiative: 5`, and `isActive: false`
- **When** `LairActionsSlot` renders
- **Then** the text "Ancient Dragon" is visible and "Init 5" (or equivalent) is visible

#### Scenario: Inactive pill does not show action buttons

- **Given** a combatant with `isActive: false`
- **When** `LairActionsSlot` renders
- **Then** no "Restore All" button is present in the DOM

### Requirement: LairActionsSlot renders active expanded panel

The system SHALL render the full lair action panel with spend and restore controls when `isActive` is true.

#### Scenario: Active panel shows combatant name

- **Given** a combatant with `name: "Ancient Dragon"`, `isActive: true`
- **When** `LairActionsSlot` renders
- **Then** the combatant name "Ancient Dragon" appears in the expanded panel

#### Scenario: Active panel shows Restore All button

- **Given** a combatant with `isActive: true` and at least one lair action
- **When** `LairActionsSlot` renders
- **Then** a button with `data-testid="lair-action-restore-all"` is present

### Requirement: Restore all charges calls onUpdate

The system SHALL call `onUpdate` with all lair action charges restored when "Restore All" is clicked.

#### Scenario: Restore all restores charges

- **Given** a combatant with `isActive: true` and a lair action with `usesRemaining: 2`
- **When** the user clicks the "Restore All" button
- **Then** `onUpdate` is called with each lair action's `usesRemaining` incremented by 1

### Requirement: onNextTurn is callable from active panel

The system SHALL call `onNextTurn` when the appropriate next-turn control is activated in the active state.

#### Scenario: Active panel exposes next turn trigger

- **Given** a combatant with `isActive: true` and an `onNextTurn` callback
- **When** the user interacts with the next-turn control
- **Then** `onNextTurn` is called

### Requirement: Reliability

The `LairActionsSlot` unit tests SHALL pass reliably in the jsdom test environment.

#### Scenario: Tests pass in jsdom CI environment

- **Given** the jsdom test environment
- **When** `npm run test:unit` runs
- **Then** all `LairActionsSlot` tests pass
