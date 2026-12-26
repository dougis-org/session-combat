# routes Specification

## Purpose

Defines how admin-protected global monster route handlers surface database errors during administrator permission checks as HTTP 500 responses rather than silently downgrading them to 403.

## Requirements

### Requirement: Routes handle null from `isUserAdmin` as 500

The system SHALL return HTTP 500 with `{ error: 'Internal server error' }` when `isUserAdmin` returns `null`.

#### Scenario: DB error during admin check on PUT /api/monsters/global/[id]

- **Given** an authenticated request to PUT `/api/monsters/global/[id]`
- **When** `isUserAdmin` returns `null` due to a DB error
- **Then** the route returns HTTP 500

#### Scenario: DB error during admin check on DELETE /api/monsters/global/[id]

- **Given** an authenticated request to DELETE `/api/monsters/global/[id]`
- **When** `isUserAdmin` returns `null` due to a DB error
- **Then** the route returns HTTP 500

### Requirement: Reliability

Admin-protected routes SHALL return HTTP 500 when a database failure occurs during an administrator permission check and SHALL NOT silently downgrade the failure to HTTP 403.

#### Scenario: No silent status code downgrade

- **Given** DB failure during admin check
- **When** any admin-protected route is called
- **Then** caller receives 500, never a silent 403 masking the infrastructure failure
