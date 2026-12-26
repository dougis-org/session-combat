# encounter-deletion Specification

## Purpose

Ensure `DELETE /api/encounters/[id]` removes the owning user's encounter from MongoDB, rejects unauthenticated requests, returns 404 for missing or unowned records, and leaves other encounters intact.

## Requirements

### Requirement: Encounter deletion removes the record from the database

The system SHALL delete the encounter document from MongoDB when a confirmed delete request is received, such that the encounter does not reappear after the UI refreshes.

#### Scenario: Confirmed deletion removes encounter

- **Given** an authenticated user has at least one encounter
- **When** a DELETE request is sent to `/api/encounters/[id]` with a valid auth token
- **Then** the API returns HTTP 200
- **And** a subsequent `GET /api/encounters` does not include the deleted encounter

#### Scenario: Deletion of one encounter does not affect other encounters

- **Given** an authenticated user has two or more encounters
- **When** one encounter is deleted
- **Then** only that encounter is removed
- **And** remaining encounters are unaffected

#### Scenario: Unauthenticated delete request is rejected

- **Given** a DELETE request to `/api/encounters/[id]` is made without a valid auth token
- **When** the request is processed
- **Then** the API returns HTTP 401
- **And** no document is deleted

### Requirement: Encounter deletion idempotency

The system SHALL return HTTP 404 without affecting other records when a DELETE request targets an encounter ID that has already been deleted.

#### Scenario: Delete operation is idempotent for the owning user

- **Given** an encounter has been deleted
- **When** a second DELETE request is sent for the same encounter ID
- **Then** the API returns HTTP 404 (not found)
- **And** no other data is affected

### Requirement: Encounter deletion ownership enforcement

The system SHALL prevent an authenticated user from deleting another user's encounter and SHALL return HTTP 404 without modifying the target record.

#### Scenario: User cannot delete another user's encounter

- **Given** User A and User B each have an encounter
- **When** User A sends a DELETE request for User B's encounter ID
- **Then** the API returns HTTP 404
- **And** User B's encounter is not deleted
