# typecheck-validation Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: D&D Beyond fixture-contract cleanup can complete as a
focused typecheck change

The system SHALL allow the D&D Beyond fixture-contract cleanup tracked in #138
to be completed as a focused test-maintenance change without requiring
production import behavior changes.

#### Scenario: D&D Beyond fixture-related typecheck failures are removed

- **Given** the repository contains the #138 cleanup changes
- **When** `npx tsc --noEmit` is run from the project root
- **Then** TypeScript no longer reports the D&D Beyond fixture-related failures
  from `tests/fixtures/dndBeyondCharacter.ts` or
  `tests/unit/import/dndBeyondCharacterImport.test.ts`

#### Scenario: Production contracts remain the source of truth

- **Given** the D&D Beyond fixture cleanup is implemented
- **When** the change is reviewed
- **Then** the fix is centered on fixture and test alignment
- **And** `lib/dndBeyondCharacterImport.ts` contract definitions are not widened
  solely to silence test failures

### Requirement: test fixtures and helpers must match current exported
contracts

The system SHALL keep D&D Beyond import fixtures and tests aligned with the
current exported import and normalized-character contracts.

#### Scenario: Shared D&D Beyond fixtures satisfy the current import contract

- **Given** the shared fixture file constructs a representative imported
  character payload
- **When** the fixture is consumed by import tests
- **Then** the fixture satisfies `DndBeyondCharacterData` directly
- **And** nested modifier and action entries use the current allowed unions
  rather than widened `string` values

#### Scenario: Import tests preserve contract safety in override-heavy cases

- **Given** the import unit tests override nested modifier, action, race, stat,
  or inventory data from the shared fixture
- **When** those tests are typechecked
- **Then** the overrides preserve the current contract shape without repeated
  unsafe casts
- **And** optional normalized fields are narrowed explicitly before property
  assertions

### Requirement: Performance

#### Scenario: No new runtime work is introduced

- **Given** this change touches fixtures and tests only
- **When** the project is built and typechecked
- **Then** the change introduces no new production runtime behavior
- **And** validation cost remains limited to normal compile and test execution

### Requirement: Security

#### Scenario: Contract cleanup does not weaken import enforcement

- **Given** the change updates only fixtures, tests, and typed helper patterns
- **When** the import flow is reviewed
- **Then** no auth, fetch, or normalization guard in production code is weakened
  to accommodate the tests

### Requirement: Reliability

#### Scenario: Typecheck output becomes more attributable

- **Given** a maintainer runs repo-wide typecheck after the #138 cleanup
- **When** a failure remains
- **Then** the D&D Beyond fixture-related failure cluster is no longer part of
  the output
- **And** any remaining failures are easier to attribute to separate work
