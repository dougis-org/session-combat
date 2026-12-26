# auth-me Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: `GET /api/auth/me` response includes username

The system SHALL include the authenticated user's `username` in the `GET /api/auth/me` response body.

#### Scenario: Authenticated user receives username in response

- **Given** a registered user with `username: "doug42"` and a valid auth cookie
- **When** `GET /api/auth/me` is called
- **Then** the response is `200` with body `{ authenticated: true, userId, email, isAdmin, username: "doug42" }`

#### Scenario: Response shape is backward-compatible

- **Given** any existing consumer of `GET /api/auth/me`
- **When** the updated endpoint is called
- **Then** all previously present fields (`authenticated`, `userId`, `email`, `isAdmin`) are still present in the response — `username` is additive only

#### Scenario: Unauthenticated request is still rejected

- **Given** a request with no auth cookie
- **When** `GET /api/auth/me` is called
- **Then** the response is `401` (behavior unchanged from before this change)

### Requirement: Reliability

_(covered by functional scenarios above)_
