# registration-factory Specification

## Purpose

Define `registerTestUser`, the shared helper that integration tests use to register a user over HTTP, and keep it distinct from the synchronous `createTestUser` data factory.

## Requirements

### Requirement: `registerTestUser` is the HTTP registration helper

The system SHALL export `registerTestUser(baseUrl: string, prefix?: string): Promise<{ email: string; password: string; cookie: string; userId: string; username: string }>` from `tests/integration/helpers/users.ts`, and SHALL NOT export `createTestUser` or `uniqueEmail` from that file.

#### Scenario: Happy path — successful registration

- **Given** a running test server at `baseUrl`
- **When** `registerTestUser(baseUrl, "myprefix")` is called
- **Then** it returns `{ email, password, cookie, userId, username }` where `email` matches `myprefix-*@example.com`, `cookie` is a valid auth-token string, and `userId` is a non-empty string

#### Scenario: Email is generated via `createTestUser` from `auth.test.helpers.ts`

- **Given** `helpers/users.ts` is loaded
- **When** `registerTestUser` generates an email internally
- **Then** the email originates from `createTestUser` imported from `auth.test.helpers.ts`, not from any logic defined in `helpers/users.ts`

#### Scenario: Registration failure throws

- **Given** the server returns a non-201 status
- **When** `registerTestUser` receives that response
- **Then** it throws an error containing the status code and response body

### Requirement: All non-auth integration test files use `registerTestUser`

The system SHALL have zero imports of `createTestUser` from `tests/integration/helpers/users` across all integration test files.

#### Scenario: No integration test imports the old helper

- **Given** the test files under `tests/integration/`
- **When** their imports from `tests/integration/helpers/users` are inspected
- **Then** none imports `createTestUser`, and files that register a user through that module import `registerTestUser`

### Requirement: No name collision between user factories

The name `createTestUser` SHALL refer only to the synchronous data factory in `auth.test.helpers.ts` within the integration test helpers.

#### Scenario: No silent name collision between factories

- **Given** a developer imports `createTestUser` in a test file
- **When** TypeScript resolves the import
- **Then** it can only resolve to `auth.test.helpers.ts` (sync data factory); the async registration function is only reachable as `registerTestUser` from `helpers/users.ts`
