# delete-character-not-found Specification

## Purpose

Ensure `deleteCharacter` throws an explicit error when no character document matches the requested `id` and `userId`, preventing silent no-op deletions.

## Requirements

### Requirement: deleteCharacter throws when no document is matched

The system SHALL throw an `Error` when `deleteCharacter` is called with an `id`/`userId` pair that does not match any document in the `characters` collection, converting what was previously a silent no-op into a detectable failure.

#### Scenario: Delete succeeds for an existing character

- **Given** a character exists in the `characters` collection with the given `id` and `userId`
- **When** `deleteCharacter(id, userId)` is called
- **Then** the character's `deletedAt` field is set to a current `Date`, the function resolves without error, and the DELETE endpoint returns HTTP 200

#### Scenario: Delete throws when character is not found

- **Given** no document in the `characters` collection matches the given `id` and `userId`
- **When** `deleteCharacter(id, userId)` is called
- **Then** the function throws an `Error` with message `Character <id> not found` and the DELETE endpoint returns HTTP 500

#### Scenario: Delete is not re-entrant for an already-deleted character

- **Given** a character has already been soft-deleted (`deletedAt` is set)
- **When** the DELETE route handler is called again for the same character
- **Then** the route's `loadCharacters` pre-check returns nothing (character not in `characters_active` view), the handler returns HTTP 404 **before** calling `deleteCharacter`, and `deleteCharacter` is never invoked

### Requirement: Reliability

`deleteCharacter` SHALL fail explicitly with an `Error` rather than succeeding silently whenever no character document matches the given `id` and `userId`.

#### Scenario: Missing character fails visibly

- **Given** no character document matches `(id, userId)` in the `characters` collection
- **When** `deleteCharacter(id, userId)` is called
- **Then** the promise rejects with `Error("Character <id> not found")` rather than resolving silently
