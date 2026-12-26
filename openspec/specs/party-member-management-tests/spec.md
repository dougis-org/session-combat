# party-member-management-tests Specification

## Purpose

Defines end-to-end regression test coverage in `tests/e2e/parties.spec.ts` for adding and removing party members via the party edit flow, verifying accurate member counts, displayed names, and parallel test isolation.

## Requirements

### Requirement: Party member add regression test

The system SHALL have a test that verifies adding a member to an existing party via the edit flow increases the member count.

#### Scenario: Add a member to an existing party

- **Given** a fresh user with characters "Aragorn" and "Legolas" seeded, and a party "Fellowship" created with only "Aragorn"
- **When** the user edits the party, checks "Legolas", and saves
- **Then** the party card shows "Members: 2"

#### Scenario: Added member name appears on party card

- **Given** a party with "Aragorn" only, after adding "Legolas" via the edit flow
- **When** the party list is shown
- **Then** "Legolas" is visible on the Fellowship party card

### Requirement: Party member remove regression test

The system SHALL have a test that verifies removing a member from an existing party via the edit flow decreases the member count.

#### Scenario: Remove a member from an existing party

- **Given** a fresh user with "Aragorn" and "Legolas" seeded, and a party "Fellowship" with both members
- **When** the user edits the party, unchecks "Aragorn", and saves
- **Then** the party card shows "Members: 1"

#### Scenario: Removed member name no longer appears on party card

- **Given** a party with "Aragorn" and "Legolas", after removing "Aragorn" via the edit flow
- **When** the party list is shown
- **Then** "Aragorn" is not visible on the Fellowship party card, "Legolas" is

### Requirement: Party card shows correct names after member changes

The system SHALL display accurate member names on the party card after both add and remove edits.

#### Scenario: Party card reflects final member state after multiple edits

- **Given** a party created with "Aragorn", then "Legolas" added, then "Aragorn" removed
- **When** the party list is displayed
- **Then** the card shows "Members: 1" and "Legolas" is visible; "Aragorn" is not

### Requirement: Reliability

The party member management E2E tests SHALL be self-contained and isolated per worker so they pass reliably in parallel.

#### Scenario: Member management tests are idempotent

- **Given** no pre-existing data in the DB
- **When** the `"Party member management"` describe block runs
- **Then** all three tests pass — setup is entirely self-contained via `registerUser` + `seedCharacter`

#### Scenario: Member management tests are thread-safe

- **Given** the `beforeEach` registers a fresh user and seeds characters with identity-prefixed names per test
- **When** parallel workers run the add and remove tests simultaneously
- **Then** each worker operates on its own user's data; no cross-contamination occurs
