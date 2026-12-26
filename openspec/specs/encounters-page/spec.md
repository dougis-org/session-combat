# encounters-page Specification

## Purpose

Export `EncountersContent` from `app/encounters/page.tsx` and maintain unit test coverage for encounter listing, empty state, error handling, creation entry point, and confirmed deletion.

## Requirements

### Requirement: EncountersPage unit test coverage

The system SHALL export `EncountersContent` as a named export from `app/encounters/page.tsx` and SHALL maintain unit tests covering fetch-on-mount, list rendering, empty state, error handling, the Add button, and the confirmed delete flow.

#### Scenario: Renders encounter list after successful fetch

- **Given** `fetch('/api/encounters')` returns an array of encounters
- **When** `EncountersContent` mounts
- **Then** each encounter's name is visible in the DOM

#### Scenario: Shows empty state when no encounters exist

- **Given** `fetch('/api/encounters')` returns an empty array
- **When** `EncountersContent` mounts
- **Then** a message indicating no encounters are present is displayed (e.g. "No encounters yet")

#### Scenario: Renders "Add New Encounter" button

- **Given** `EncountersContent` has mounted and the fetch has resolved
- **When** the user views the page
- **Then** a button labeled "Add New Encounter" is present

#### Scenario: Handles fetch error gracefully

- **Given** `fetch('/api/encounters')` throws or returns a non-OK response
- **When** `EncountersContent` mounts
- **Then** an error message is displayed and the page does not crash

#### Scenario: Delete opens confirmation dialog, sends DELETE request, and refreshes list

- **Given** an encounter is rendered with a Delete button
- **When** the user clicks Delete and confirms in the in-app confirmation dialog
- **Then** `fetch` is called with the DELETE method for that encounter's URL and the list is re-fetched

#### Scenario: Delete is cancelled when user dismisses confirmation dialog

- **Given** an encounter is rendered with a Delete button
- **When** the user clicks Delete and cancels the in-app confirmation dialog
- **Then** no DELETE request is made

### Requirement: EncountersPage unit test network isolation

The system SHALL mock `global.fetch` in `EncountersPage` unit tests and restore it after each test so no real network requests are made.

#### Scenario: No real network calls

- **Given** the unit test suite runs in Jest without network access
- **When** any `EncountersContent` test executes
- **Then** all `fetch` calls are intercepted by a mocked `global.fetch` that is restored in `afterEach`
