# dice-roll Specification

## Purpose

Define the dice-roll result modal's formula sizing, pool reset on roll, and responsive layout for large pools in the global dice panel.

## Requirements

### Requirement: Increase font size of roll formula

The system SHALL display the roll formula in the result modal at a highly visible font size.

#### Scenario: Roll formula display

- **Given** a user triggers a roll
- **When** the result modal appears
- **Then** the label indicating the formula (e.g., "1 d20") is displayed with `text-xl` or `text-2xl` sizing, rather than `text-xs`

### Requirement: Reset dice pool on roll

The system SHALL clear the dice pool selection immediately upon rolling.

#### Scenario: Dice pool clears after roll

- **Given** a user has staged a pool of "2 d6 + 2" in the global dice panel
- **When** the user clicks "Roll"
- **Then** the roll is dispatched and the dice pool panel instantly resets to 0 selected dice and a 0 modifier

### Requirement: Performance of dice roll modal readout

The system SHALL keep the result modal responsive and wrap per-die readout items cleanly when rendering large dice pools.

#### Scenario: Rendering large pools does not block

- **Given** a user rolls a very large pool (e.g. 20 dice)
- **When** the modal renders the per-die readout chips
- **Then** the UI remains responsive and the container wraps the items cleanly
