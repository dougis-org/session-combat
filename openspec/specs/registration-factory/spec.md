# registration-factory Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: `registerTestUser` replaces `createTestUser` as the HTTP registration helper

The system SHALL export `registerTestUser(baseUrl: string, prefix?: string): Promise<{ email: string; password: string; cookie: string; userId: string }>` from `tests/integration/helpers/users.ts`, and SHALL NOT export `createTestUser` or `uniqueEmail` from that file.

#### Scenario: Happy path — successful registration

- **Given** a running test server at `baseUrl`
- **When** `registerTestUser(baseUrl, "myprefix")` is called
- **Then** it returns `{ email, password, cookie, userId }` where `email` matches `myprefix-*@example.com`, `cookie` is a valid auth-token string, and `userId` is a non-empty string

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

#### Scenario: Migrated files compile and pass

- **Given** the 12 test files that previously imported `createTestUser` from `helpers/users.ts`
- **When** `tsc --noEmit` and the integration suite run
- **Then** no type errors and all tests pass

### Requirement: Reliability

#### Scenario: No silent name collision between factories

- **Given** a developer imports `createTestUser` in a test file
- **When** TypeScript resolves the import
- **Then** it can only resolve to `auth.test.helpers.ts` (sync data factory); the async registration function is only reachable as `registerTestUser` from `helpers/users.ts`
