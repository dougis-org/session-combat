# test-infrastructure Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: Test Dependency Baseline

The system SHALL use `@testcontainers/mongodb` ^12.0.1, `@testcontainers/postgresql` ^12.0.1, `jest` ^30.x, `jest-environment-jsdom` ^30.x, `@types/jest` ^30.x, `@testing-library/jest-dom` ^7.x, and `ts-jest` ^29.4.12, transformed exclusively through `ts-jest`, with the unused `@swc/jest` dependency removed, to resolve known HIGH/CRITICAL CVEs and keep the test toolchain current on the Jest 30 line.

#### Scenario: Install upgraded dependencies without conflicts

- **Given** the test environment setup
- **When** `npm install` is executed to apply package.json updates
- **Then** the dependencies install cleanly without peer dependency conflicts.

#### Scenario: Existing integration test suite passes

- **Given** the existing integration and e2e test suites
- **When** the test runner is executed
- **Then** the tests using `MongoDBContainer` successfully boot the container, execute tests, and tear down without regressions.

#### Scenario: Unused transform dependency removed

- **Given** `@swc/jest` was previously listed in `package.json` with no config file referencing it and no other package depending on it
- **When** the dependency baseline is updated
- **Then** `@swc/jest` no longer appears in `package.json` or `package-lock.json`, and `npm ls @swc/jest` reports it as not found.

#### Scenario: Existing unit test suite passes under Jest 30

- **Given** the existing `tests/unit` suite and `jest.config.js` (`testEnvironment: "jsdom"`, `ts-jest` transform)
- **When** `npm run test:unit` is executed against the upgraded dependencies
- **Then** all tests that passed before the upgrade continue to pass, with no changes required to application code under `app/` or `lib/`.

### Requirement: Unit Test Script Path Filtering

The `test:unit` npm script SHALL select the `tests/unit` path scope using the CLI flag name valid for the installed Jest major version.

#### Scenario: test:unit uses the Jest-30-valid flag

- **Given** Jest 30 renames the `--testPathPattern` CLI flag to `--testPathPatterns`
- **When** the `test:unit` script in `package.json` is invoked
- **Then** it uses `--testPathPatterns='tests/unit'` and runs only the `tests/unit` subset, exiting 0 with coverage collected as before.

### Requirement: Security

#### Scenario: Security audit scan

- **Given** the project with upgraded test dependencies
- **When** `npm audit --audit-level=high` is executed
- **Then** the command exits with code 0, confirming zero HIGH or CRITICAL vulnerabilities are present in the dependency tree.

### Requirement: Reliability

#### Scenario: Coverage output remains ingestible by Codacy

- **Given** CI uploads `coverage/lcov.info` produced by `npm run test:unit` and `npm run test:integration -- --coverage` to Codacy
- **When** the Jest 30 upgrade is applied
- **Then** `coverage/lcov.info` continues to be produced in the same location and lcov format, with no changes to `collectCoverageFrom` needed in either Jest config.

### Requirement: Operability

#### Scenario: No application code changes introduced

- **Given** this change's scope is limited to test tooling
- **When** the change is complete
- **Then** a diff against the base branch shows no modified files under `app/` or `lib/` — only `package.json`, `package-lock.json`, and, if strictly required by a Jest 30 breaking change, `jest.config.js` and/or `jest.integration.config.js`.
