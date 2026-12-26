# spell-schema Specification

## Purpose

Defines the `SpellTemplate` MongoDB document schema stored in the `spellTemplates` collection and its global-only admin write access control.

## Requirements

### Requirement: SpellTemplate Schema

The system SHALL store spell data in a `spellTemplates` MongoDB collection with the following schema.

#### Scenario: SpellTemplate structure

- **Given** a SpellTemplate document
- **When** stored in the database
- **Then** it SHALL contain: `id`, `userId` (GLOBAL_USER_ID), `isGlobal: true`, `source: "open5e"`, `name`, `level`, `concentration`, `school`, `description`, `castingTime`, `range`, `duration`, `components` (object with verbal/somatic/material booleans), `createdAt`, `updatedAt`

#### Scenario: Concentration flag present

- **Given** a spell requiring concentration
- **When** stored as SpellTemplate
- **Then** the `concentration` field SHALL be `true`

#### Scenario: Cantrip spells

- **Given** a cantrip spell (level 0)
- **When** stored as SpellTemplate
- **Then** the `level` field SHALL be `0`

### Requirement: Global-only spell access control

The system SHALL restrict `spellTemplates` creation, modification, and deletion to admin users and SHALL store all created spell templates as global records owned by `GLOBAL_USER_ID`.

#### Scenario: Global-only spells

- **Given** a non-admin user
- **When** they attempt to create, modify, or delete a spellTemplate
- **Then** the system SHALL return 403 Forbidden

#### Scenario: Admin spells

- **Given** an admin user
- **When** they create a spellTemplate via API
- **Then** the spell SHALL be created with `isGlobal: true` and `userId: GLOBAL_USER_ID`
