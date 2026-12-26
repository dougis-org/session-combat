# auth-me Specification

## Purpose

Defines the `GET /api/auth/me` response contract including the authenticated user's `username` field and graceful fallback behavior when user profile lookup fails.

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

If the user lookup fails in `GET /api/auth/me`, the endpoint SHALL log the error and still return `200` with `isAdmin: false` and `username: undefined`.

#### Scenario: User lookup failure falls back gracefully

- **Given** an authenticated user with a valid auth cookie
- **When** `getUserById` throws an unexpected error during `GET /api/auth/me`
- **Then** the error is logged server-side and the endpoint returns `200` with `isAdmin: false` and `username` omitted
