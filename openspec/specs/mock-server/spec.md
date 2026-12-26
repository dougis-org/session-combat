# mock-server Specification

## Purpose

Defines the reusable D&D Beyond HTTP mock server helper used by integration tests to simulate the external character service without duplicating server lifecycle code.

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
