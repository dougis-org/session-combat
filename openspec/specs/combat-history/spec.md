# combat-history Specification

## Purpose

Defines persistence of combat history documents, `completedAt` timestamps on combat end, server-confirmed client state clearing, and active-combat querying.

## Requirements

### Requirement: Combat documents are inserted, not upserted

The system SHALL create a new `combatStates` document for every `POST /api/combat` request, never overwriting an existing document for the same user.

#### Scenario: Two sequential combats produce two documents

- **Given** a DM has completed one combat for a campaign
- **When** the DM starts a second combat (POST /api/combat)
- **Then** the `combatStates` collection contains two documents for that userId; the first document is unchanged

#### Scenario: POST without campaignId is rejected

- **Given** an authenticated DM
- **When** POST /api/combat is called without a `campaignId` field in the body
- **Then** the server responds with HTTP 400 and an error message; no document is inserted

### Requirement: `completedAt` is set when a combat ends

The system SHALL set `completedAt = new Date()` on a `combatStates` document when `PUT /api/combat/[id]` is called with `isActive: false`.

#### Scenario: Ending combat sets completedAt

- **Given** an active combat document in the DB (`isActive: true`, no `completedAt`)
- **When** PUT /api/combat/[id] is called with `{ isActive: false }`
- **Then** the document has `isActive: false` and `completedAt` is set to approximately the current time (within 5 seconds)

#### Scenario: Updating a non-isActive field does not set completedAt

- **Given** an active combat document
- **When** PUT /api/combat/[id] is called with `{ currentRound: 3 }` (isActive unchanged)
- **Then** `completedAt` remains unset; `isActive` remains `true`

### Requirement: endCombat awaits server confirmation before clearing local state

The system SHALL NOT clear client combat state until the PUT /api/combat/[id] call to set `isActive: false` has succeeded.

#### Scenario: endCombat clears state after successful PUT

- **Given** an active combat in `useCombat`
- **When** `endCombat()` is called and the PUT succeeds
- **Then** `combatState` becomes `null`; setup view is shown

#### Scenario: endCombat preserves local state on PUT failure

- **Given** an active combat in `useCombat`
- **When** `endCombat()` is called and the PUT returns an error
- **Then** `combatState` remains non-null; an error message is shown; the DM can retry

### Requirement: Active combat query filters by isActive

The system SHALL query `combatStates` with `{ userId, isActive: true }` when fetching the current combat (was: `{ userId }` only).

#### Scenario: GET /api/combat returns null when no active combat exists

- **Given** a DM who has completed one combat (isActive: false) and has not started another
- **When** GET /api/combat is called
- **Then** the response is `null` (HTTP 200 with null body)

#### Scenario: GET /api/combat returns the active combat when one exists

- **Given** a DM with one completed combat and one active combat in the DB
- **When** GET /api/combat is called
- **Then** the response contains the active combat document

#### Scenario: GET /api/combat/[id] still returns any document by id

- **Given** a completed combat document
- **When** GET /api/combat/[id] is called with its id
- **Then** the document is returned regardless of `isActive` value

### Requirement: Reliability of endCombat failure handling

The system SHALL keep active combat state in the client and display an error message when the `PUT /api/combat/[id]` request to end combat fails.

#### Scenario: DB desync prevention on endCombat failure

- **Given** the PUT to set isActive=false returns a 500 error
- **When** endCombat() handles the error
- **Then** the client still shows the active combat UI; no silent data loss occurs; the user sees an error message

### Requirement: Security of combat document ownership

The system SHALL reject attempts to update or end a combat document owned by another user with HTTP 404.

#### Scenario: User cannot end another user's combat

- **Given** User A has an active combat with id `abc`
- **When** User B calls PUT /api/combat/abc with `{ isActive: false }`
- **Then** the server responds with HTTP 404 (document not found for that userId)
