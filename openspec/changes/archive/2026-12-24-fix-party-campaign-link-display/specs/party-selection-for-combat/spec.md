## MODIFIED Requirements

### Requirement: Party selector is available in combat setup

The combat setup "From Library" panel SHALL display a party selector dropdown allowing users to optionally choose one party from their library.

#### Scenario: Party dropdown renders with no party selected by default

- **WHEN** the user opens the combat setup page outside a campaign
- **THEN** a "Select Party (Optional)" dropdown is visible in the "From Library" panel below the encounter selector
- **AND** the default selection is "No party (all characters)"

#### Scenario: Dropdown is populated with user's parties

- **WHEN** the combat page loads and the user has saved parties
- **THEN** the party dropdown lists all parties by name
- **AND** each option represents one saved party

#### Scenario: Dropdown shows empty state when no parties exist

- **WHEN** the combat page loads and the user has no saved parties
- **THEN** the party dropdown renders with only the "No party (all characters)" option

### Requirement: Party selection is cleared when combat ends

When the user ends a combat session, the party selection state SHALL be reset to the default for the current setup page.

#### Scenario: Party selection cleared on endCombat

- **WHEN** the user ends a combat session outside a campaign
- **THEN** the party selector resets to "No party (all characters)"

#### Scenario: Campaign default restored on endCombat

- **WHEN** the user ends a campaign combat session and the campaign has a preselectable party
- **THEN** the selector resets to that party

## ADDED Requirements

### Requirement: Campaign combat setup preselects the campaign party

Campaign-scoped combat setup SHALL preselect the user's party linked to that campaign when exactly one linked party resolves to at least one library character.

#### Scenario: One linked party with characters

- **WHEN** the user opens combat setup for campaign C, which has one linked party with characters
- **THEN** that party is selected and the character count reflects it

#### Scenario: Linked party is empty

- **WHEN** the only linked party resolves to no library characters
- **THEN** "No party (all characters)" is selected

#### Scenario: Several eligible parties

- **WHEN** two linked parties each resolve to characters
- **THEN** "No party (all characters)" is selected

#### Scenario: User override

- **WHEN** the user selects another option after preselection
- **THEN** that choice is used to start combat
