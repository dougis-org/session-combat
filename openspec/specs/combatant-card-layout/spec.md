# combatant-card-layout Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: Semantic Layout Wrapping

The system SHALL group the combatant card header UI elements into semantic `div` wrappers.

#### Scenario: Visual DOM Structure
- **Given** a rendered `CombatantCard`
- **When** the DOM is inspected
- **Then** the header section contains elements grouped inside `div`s with semantic `data-card-section` attributes for identity-stats, hp-controls, quick-rolls, and initiative.

### Requirement: Horizontal Scrolling on Mobile

The system SHALL wrap combatant card elements instead of overflowing horizontally.

#### Scenario: Small Screen Layout

- **Given** a combat screen loaded on a mobile resolution (e.g. 400px width)
- **When** viewing a CombatantCard
- **Then** the semantic UI groups (identity, hp-controls, initiative) wrap onto subsequent lines, keeping all inputs and data visible without horizontal scrolling.

### Requirement: Performance

N/A - UI structural change only.

### Requirement: Security

N/A

### Requirement: Reliability

N/A
