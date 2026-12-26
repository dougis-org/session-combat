# mock-server Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: D&D Beyond HTTP mock server helper

The system SHALL provide a reusable D&D Beyond HTTP mock server at `tests/mocks/dndBeyond/server.ts` that integration tests can use without duplicating server lifecycle code.

#### Scenario: Integration test sets up mock server via helper

- **Given** an integration test imports `createDndBeyondMockServer` from `tests/mocks/dndBeyond/server.ts`
- **When** `setup()` is called in `beforeAll`
- **Then** a real HTTP server is listening on a random port and `DND_BEYOND_CHARACTER_SERVICE_BASE_URL` is set to point at it

#### Scenario: Integration test tears down mock server via helper

- **Given** a mock server was started via `setup()`
- **When** `teardown()` is called in `afterAll`
- **Then** the server is closed and no port remains open

### Requirement: characterImport integration test uses shared mock server helper

The system SHALL use `createDndBeyondMockServer` from `tests/mocks/dndBeyond/server.ts` instead of an inline `createServer` block.

#### Scenario: Character import integration test runs identically after refactor

- **Given** the inline server block is replaced with the helper
- **When** the integration test suite runs
- **Then** all existing assertions pass without modification

### Requirement: Operability

#### Scenario: No new package dependencies

- **Given** the refactor is complete
- **When** `package.json` is inspected
- **Then** no new entries appear in `dependencies` or `devDependencies`
