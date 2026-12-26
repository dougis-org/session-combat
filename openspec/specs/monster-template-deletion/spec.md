# monster-template-deletion Specification

## Purpose

Defines user-owned monster template deletion, UUID-based ID normalization in monster template loaders, and ownership enforcement preventing cross-user template deletion.

## Requirements

### Requirement: User monster template deletion removes the record from the database

The system SHALL delete a user-owned monster template document from MongoDB when a valid delete request is received, such that the template does not reappear after the UI refreshes.

#### Scenario: Confirmed deletion removes user monster template

- **Given** an authenticated user has at least one custom monster template
- **When** a DELETE request is sent to /api/monsters/[id] with a valid auth token
- **Then** the API returns HTTP 200
- **And** a subsequent GET /api/monsters does not include the deleted template

#### Scenario: Unauthenticated delete request is rejected

- **Given** a DELETE request to /api/monsters/[id] is made without a valid auth token
- **When** the request is processed
- **Then** the API returns HTTP 401
- **And** no document is deleted

### Requirement: Global monster template loader returns correct id

The system SHALL return the UUID `id` field (not the ObjectId string) from `loadGlobalMonsterTemplates`, consistent with the fix applied to all other loaders.

#### Scenario: loadGlobalMonsterTemplates returns UUID ids

- **Given** global monster templates exist in the database with a UUID `id` field
- **When** `storage.loadGlobalMonsterTemplates()` is called
- **Then** each returned template has `id` equal to the UUID stored in the document
- **And** not the MongoDB ObjectId string

### Requirement: Security

The system SHALL prevent an authenticated user from deleting another user's monster template.

#### Scenario: User cannot delete another user's monster template

- **Given** User A and User B each have a custom monster template
- **When** User A sends a DELETE request for User B's template ID
- **Then** the API returns HTTP 404
- **And** User B's template is not deleted
