# permissions Specification

## Purpose

Defines the shared `isUserAdmin` authorization helper in `lib/permissions.ts` and how admin-protected routes distinguish database failures from non-admin rejections.

## Requirements

### Requirement: Shared `isUserAdmin` authorization helper

The system SHALL export `isUserAdmin(userId: string): Promise<boolean | null>` from `lib/permissions.ts`, returning `true` for admin users, `false` for non-admin users, and `null` on DB error.

#### Scenario: Admin user lookup succeeds

- **Given** a MongoDB user document exists with `isAdmin: true` for the given userId
- **When** `isUserAdmin(userId)` is called
- **Then** the function returns `true`

#### Scenario: Non-admin user lookup succeeds

- **Given** a MongoDB user document exists without `isAdmin: true` for the given userId
- **When** `isUserAdmin(userId)` is called
- **Then** the function returns `false`

#### Scenario: User not found

- **Given** no MongoDB user document exists for the given userId
- **When** `isUserAdmin(userId)` is called
- **Then** the function returns `false`

#### Scenario: DB error during lookup

- **Given** the MongoDB connection fails or throws during the query
- **When** `isUserAdmin(userId)` is called
- **Then** the function returns `null` (not `false`, not throws)

#### Scenario: Invalid ObjectId format

- **Given** the userId string cannot be parsed as a valid MongoDB ObjectId
- **When** `isUserAdmin(userId)` is called
- **Then** the function returns `null`

### Requirement: Reliability

Admin-protected routes SHALL return HTTP 500 rather than HTTP 403 when an admin check fails due to a database error.

#### Scenario: DB failure does not silently return wrong status

- **Given** MongoDB is unavailable
- **When** an admin-protected route is called
- **Then** the route returns HTTP 500 (not 403)
