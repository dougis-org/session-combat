# storage-test-mocks-narrow-repos Specification

## Purpose

Requires API routes to call the storage repo modules directly, and their unit tests to mock those same modules, so that a wrong repo call or a missing mock shows up in tests.

## Requirements

### Requirement: Route handlers use narrow storage repos

Route handlers under `app/` SHALL import repo modules from `@/lib/storage/<repo>`
directly instead of the `storage` facade from `@/lib/storage`.

#### Scenario: Route calls its repo directly

- **Given** an API request to a route that reads stored data (e.g. `GET /api/conditions/catalog`)
- **When** the handler runs
- **Then** the data access is performed through the corresponding repo (e.g. `conditionCatalogRepo.loadConditionCatalog`)

#### Scenario: No facade imports remain in app code

- **Given** the source under `app/`
- **When** it is searched for imports of `@/lib/storage`
- **Then** no file imports the `storage` facade

### Requirement: Unit tests mock narrow repos

Unit tests for route handlers SHALL mock the specific repo modules they depend on rather than the `storage` facade.

#### Scenario: Test mocks target repo modules

- **Given** the unit test of a route that uses storage
- **When** it is inspected
- **Then** it uses `jest.mock('@/lib/storage/<repo>')` and does not `jest.mock('@/lib/storage')`

#### Scenario: Route unit tests do not need a database

- **Given** no MongoDB server is running
- **When** the route unit tests under `tests/unit/api` run
- **Then** they pass, because none reaches the real database through an incorrect mock path
