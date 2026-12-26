# test-helpers Specification

## Purpose

Defines the shared route-handler unit test helper signatures in `tests/unit/helpers/route.test.helpers.ts` for registering 404 and 500 response assertions without requiring a mocked `requireAuth` parameter.

## Requirements

### Requirement: `itReturns500` signature

The system SHALL call `itReturns500(handler, makeReq, setupError, description?)` without a `mockedRequireAuth` parameter.

#### Scenario: 500 test registers and passes

- **Given** a route handler wrapped by the `withAuth` factory mock
- **When** `itReturns500(handler, makeReq, setupError)` is called inside a `describe` block
- **Then** a test named "returns 500 on error" (or the provided description) is registered and passes when the storage/db mock throws

### Requirement: `itReturns500WithParams` signature

The system SHALL call `itReturns500WithParams(handler, makeReq, params, setupError, description?)` without a `mockedRequireAuth` parameter.

#### Scenario: 500-with-params test registers and passes

- **Given** a parameterized route handler wrapped by the `withAuthAndParams` factory mock
- **When** `itReturns500WithParams(handler, makeReq, params, setupError)` is called
- **Then** the test registers, the handler is invoked with the resolved params, and returns 500 when the error mock is active

### Requirement: `itReturns404WithParams` signature

The system SHALL call `itReturns404WithParams(handler, makeReq, params, setupNotFound, description?)` without a `mockedRequireAuth` parameter.

#### Scenario: 404-with-params test registers and passes

- **Given** a parameterized route handler wrapped by the `withAuthAndParams` factory mock
- **When** `itReturns404WithParams(handler, makeReq, params, setupNotFound)` is called
- **Then** the test registers and returns 404 when the not-found mock is active
