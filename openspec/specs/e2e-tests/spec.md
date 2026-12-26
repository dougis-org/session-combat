# e2e-tests Specification

## Purpose

Maintain Playwright regression test coverage for monster import validation and encounter creation workflows in `tests/e2e/monsters.spec.ts` and `tests/e2e/encounters.spec.ts`.

## Requirements

### Requirement: Monster Import Regression Tests

The system SHALL verify the monster import functionality through automated Playwright regression tests.

#### Scenario: Valid JSON Import

- **Given** the user is on the monster import page
- **When** the user uploads a valid monster JSON file using the import form
- **Then** the monster is successfully imported, persisted, and displayed in the application

#### Scenario: Invalid JSON Import Rejection

- **Given** the user is on the monster import page
- **When** the user uploads a malformed or invalid JSON file
- **Then** the UI displays an appropriate error message and prevents the import

#### Scenario: 5MB File Size Rejection

- **Given** the user is on the monster import page
- **When** the user attempts to upload a file whose simulated size exceeds 5MB (the application's `MAX_FILE_SIZE` limit)
- **Then** the UI immediately rejects the file and displays an error without attempting the upload

### Requirement: Encounter Creation Regression Tests

The system SHALL verify the encounter creation functionality through automated Playwright regression tests.

#### Scenario: Create Encounter with Imported Monster

- **Given** an authenticated user who has imported a monster
- **When** the user creates a new encounter and adds the imported monster
- **Then** the encounter is successfully created and persisted with the correct data

### Requirement: Performance of oversized file rejection test

The system SHALL generate oversized upload payloads in memory via `Buffer.alloc` in `tests/e2e/monsters.spec.ts` rather than committing large fixture files to disk.

#### Scenario: Test Execution Latency

- **Given** the Playwright test runner executing the regression suite
- **When** it encounters the 5MB file size limit test
- **Then** it completes the test execution near-instantaneously by using an in-memory `Buffer.alloc` rather than committing or reading a large file from disk

### Requirement: Reliability of monster and encounter E2E suites

The system SHALL maintain deterministic, flake-free execution for `tests/e2e/monsters.spec.ts` and `tests/e2e/encounters.spec.ts` under `npm run test:regression`.

#### Scenario: Test Suite Stability

- **Given** the CI environment running `npm run test:regression`
- **When** the tests execute on the main branch
- **Then** the `monsters.spec.ts` and `encounters.spec.ts` tests pass consistently without flakiness
