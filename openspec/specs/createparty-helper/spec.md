# createparty-helper Specification

## Purpose

Ensure the Playwright E2E `createParty()` helper selects party members deterministically by character label (`memberNames`) rather than DOM position, keeping parallel and clean-database party tests isolated and reliable.

## Requirements

### Requirement: `createParty()` selects members by label, not position

The system SHALL select party member checkboxes by matching the character's name via `getByLabel(name)` rather than by DOM position index.

#### Scenario: Members selected by name

- **Given** a user is logged in with characters "Aragorn" and "Legolas" seeded in their account
- **When** `createParty(page, { name: "Fellowship", memberNames: ["Aragorn", "Legolas"] })` is called
- **Then** the party is saved with exactly those two members, and the party card shows "Members: 2"

#### Scenario: Empty member list creates a party with no members

- **Given** a user is logged in
- **When** `createParty(page, { name: "Empty Party", memberNames: [] })` is called
- **Then** the party is saved successfully and the party card shows "Members: 0"

#### Scenario: Name not found fails loudly

- **Given** a user is logged in with no characters seeded
- **When** `createParty(page, { name: "Bad Party", memberNames: ["Ghost"] })` is called
- **Then** Playwright throws a locator error because no label matching "Ghost" exists — the test fails visibly, not silently

### Requirement: Reliability

The `createParty()` helper SHALL remain isolated across parallel Playwright workers and idempotent on a clean database when given user-scoped seeded character names.

#### Scenario: Parallel test isolation

- **Given** multiple Playwright workers running party tests simultaneously
- **When** each test calls `createParty` with its own user-scoped character names
- **Then** no worker's character list pollutes another worker's party editor; all tests pass

#### Scenario: Idempotent on clean DB

- **Given** a freshly reset database with no characters or parties
- **When** a test seeds its characters via `seedCharacter` and calls `createParty` with those names
- **Then** the test passes without relying on any pre-existing state
