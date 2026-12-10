## Purpose

Show a combatant's condition immunities on the combat card so a DM can tell at a glance which conditions cannot affect it.

## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: Condition immunity chips on combat card

The combat card SHALL display one chip per distinct entry of the combatant's `conditionImmunities` in the always-visible header, in the same row as the damage-immunity chips.

#### Scenario: Immunities render as chips

- **Given** a combatant with `conditionImmunities` of `["poisoned", "charmed"]`
- **When** its combat card renders
- **Then** two elements with `data-testid="condition-immunity-chip"` are visible, containing "poisoned" and "charmed"

#### Scenario: No immunities renders nothing

- **Given** a combatant whose `conditionImmunities` is undefined or empty
- **When** its combat card renders
- **Then** no `condition-immunity-chip` element exists

#### Scenario: Duplicates and blanks are collapsed

- **Given** `conditionImmunities` of `["Poisoned", "poisoned", " ", ""]`
- **When** the card renders
- **Then** exactly one chip is shown, labelled "Poisoned"

### Requirement: Display only

Showing condition immunities SHALL NOT change stored data, API payloads, or the behaviour of adding conditions.

#### Scenario: Adding an immune condition is unaffected

- **Given** a combatant immune to "poisoned"
- **When** the DM adds the "poisoned" condition via the modal
- **Then** the condition is applied as before, with no warning or block

## Traceability

- Proposal element (render chips) -> Requirement: Condition immunity chips on combat card
- Proposal element (display only) -> Requirement: Display only
- Design Decision 1 -> chips requirement; Decision 2 -> "Duplicates and blanks are collapsed"
- Requirement -> Task(s): chips -> tasks 1-3; display only -> task 4
