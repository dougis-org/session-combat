# user-search Specification

## Purpose

Provide an authenticated prefix-based user search endpoint (`GET /api/users/search`) that returns up to 15 matching `{ id, username }` pairs while excluding the caller. Protect the endpoint with input validation, regex metacharacter escaping, per-user rate limiting, and strict PII-safe projections.

## Requirements

### Requirement: User search endpoint

The system SHALL expose `GET /api/users/search?q=<prefix>` returning a list of `{ id, username }` pairs for authenticated users.

#### Scenario: Successful prefix search

- **Given** a user is authenticated and other users with usernames exist in the database
- **When** `GET /api/users/search?q=dou` is requested
- **Then** the response is 200 with `{ results: [{ id: string, username: string }, ...] }` containing only users whose username starts with "dou" (case-insensitive), up to 15 results

#### Scenario: No matches

- **Given** a user is authenticated
- **When** `GET /api/users/search?q=zzznomatch` is requested
- **Then** the response is 200 with `{ results: [] }`

#### Scenario: Single character query

- **Given** a user is authenticated and users exist
- **When** `GET /api/users/search?q=a` is requested
- **Then** the response is 200 with results containing users whose username starts with "a"

#### Scenario: Result cap at 15

- **Given** a user is authenticated and 20+ users have usernames beginning with "test"
- **When** `GET /api/users/search?q=test` is requested
- **Then** the response is 200 with exactly 15 results

### Requirement: Self-exclusion from search results

The system SHALL never include the authenticated caller in their own search results.

#### Scenario: Caller matches search prefix

- **Given** a user with username "dougis" is authenticated
- **When** `GET /api/users/search?q=doug` is requested
- **Then** the response does not include an entry with the caller's own `id`

### Requirement: Input validation

The system SHALL reject requests with missing or out-of-range `q` parameters with HTTP 400.

#### Scenario: Missing q parameter

- **Given** a user is authenticated
- **When** `GET /api/users/search` is requested (no `q` parameter)
- **Then** the response is 400

#### Scenario: Empty q parameter

- **Given** a user is authenticated
- **When** `GET /api/users/search?q=` is requested
- **Then** the response is 400

#### Scenario: q exceeds maximum length

- **Given** a user is authenticated
- **When** `GET /api/users/search?q=<51-character-string>` is requested
- **Then** the response is 400

#### Scenario: q at maximum length (boundary)

- **Given** a user is authenticated
- **When** `GET /api/users/search?q=<50-character-string>` is requested
- **Then** the response is 200 (valid request)

### Requirement: PII safety

The system SHALL never return email, passwordHash, tokenVersion, isAdmin, or any field other than `id` and `username` in search results.

#### Scenario: Response shape enforcement

- **Given** a user is authenticated and search returns results
- **When** `GET /api/users/search?q=<prefix>` is requested
- **Then** each result object contains only `id` and `username` keys; no other fields are present

### Requirement: Rate limiting on search endpoint

The system SHALL enforce a rate limit of 20 requests per minute per authenticated user, returning HTTP 429 on excess.

#### Scenario: Under rate limit

- **Given** a user is authenticated
- **When** fewer than 20 search requests are made within a 60-second window
- **Then** all responses are 200

#### Scenario: Rate limit exceeded

- **Given** a user is authenticated
- **When** the 21st search request is made within the same 60-second window
- **Then** the response is 429

### Requirement: Unauthenticated access denied

The system SHALL return HTTP 401 for requests without a valid session token.

#### Scenario: No auth token

- **Given** no authenticated session
- **When** `GET /api/users/search?q=test` is requested
- **Then** the response is 401

### Requirement: Security — Regex injection prevention

The system SHALL escape regular expression metacharacters in the `q` parameter before constructing the username prefix query.

#### Scenario: Metacharacter in query

- **Given** a user is authenticated
- **When** `GET /api/users/search?q=.*` or `q=(test` is requested
- **Then** the response is 200 with results matching only literal usernames starting with those characters as a literal prefix (not a wildcard match); no server error
