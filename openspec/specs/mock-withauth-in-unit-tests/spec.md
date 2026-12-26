# mock-withauth-in-unit-tests Specification

## Purpose

Defines the shared `mockAuthState` helper and route authentication assertion helpers used in API route unit tests to mock `withAuth` and `withAuthAndParams` at the middleware boundary.

## Requirements

### Requirement: Mock Auth State Helper

The system SHALL provide a central state object `mockAuthState` that allows changing the mock authentication state dynamically inside test blocks. The state object is module-scoped and must be reset in `beforeEach` blocks or via `try/finally` guards to maintain test isolation and prevent concurrent mutation between tests.

#### Scenario: Setting payload to a mock user allows authentication to pass

- **Given** `mockAuthState.payload` is configured to `MOCK_AUTH`
- **When** calling an API route wrapped with `withAuth` or `withAuthAndParams`
- **Then** the request passes authentication and executes the route's inner handler.

#### Scenario: Setting payload to null rejects request

- **Given** `mockAuthState.payload` is configured to `null`
- **When** calling an API route wrapped with `withAuth` or `withAuthAndParams`
- **Then** the request is rejected with a 401 Unauthorized status.

### Requirement: Shared Route Test Helper Assertions

The system SHALL assert route authentication behaviors by mutating `mockAuthState.payload` rather than configuring a direct mock of `requireAuth`.

#### Scenario: Asserting 401 unauthorized

- **Given** `itReturns401` or `itReturns401WithParams` is executed
- **When** the route handler is invoked within the assertion block
- **Then** `mockAuthState.payload` is set to `null` during the invocation, the status code is checked for `401`, and `mockAuthState.payload` is safely restored to its previous value afterwards.

### Requirement: Operability / Maintenance

Unit test files other than `middleware.test.ts` SHALL NOT import `requireAuth` from `@/lib/middleware`.

#### Scenario: Clean imports and compilation

- **Given** all unit tests are compiled
- **When** checking for imports of `requireAuth` from `@/lib/middleware`
- **Then** no import statement exists in any unit test file, except `middleware.test.ts`.
