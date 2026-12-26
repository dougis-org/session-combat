# dedupe-logic Specification

## Purpose

Prevent duplicate spells and monsters during Open5e synchronization by deduplicating on name and source while preserving user-created entries and supporting restartable sync runs.

## Requirements

### Requirement: Deduplication Engine

The system SHALL prevent duplicate entries when syncing from open5e.

#### Scenario: Skip existing by name and source

- **Given** a spell "Fireball" already exists with source "open5e"
- **When** sync imports "Fireball" from open5e
- **Then** "Fireball" SHALL be skipped (not re-inserted)

#### Scenario: Insert net-new item

- **Given** no spell named "Magic Missile" with source "open5e" exists
- **When** sync imports "Magic Missile" from open5e
- **Then** "Magic Missile" SHALL be inserted

#### Scenario: Different source same name

- **Given** a spell "Healing Word" with source "custom" exists
- **When** sync imports "Healing Word" from open5e
- **Then** "Healing Word" from open5e SHALL be inserted (different source)

#### Scenario: User monster not affected

- **Given** a user has created "My Goblin" (userId: "user123", source: null)
- **When** sync imports "Goblin" from open5e
- **Then** "Goblin" from open5e SHALL be inserted
- **And** "My Goblin" SHALL remain unchanged

#### Scenario: Restart mid-sync

- **Given** sync was interrupted after importing 500 spells
- **When** sync is triggered again
- **Then** the first 500 spells SHALL be skipped
- **And** remaining spells SHALL be imported

### Requirement: Reliability

Open5e synchronization SHALL be safely restartable after an interruption, importing remaining entries without creating duplicates.

#### Scenario: Restartable sync

- **Given** sync is interrupted at 50% completion
- **When** sync is re-triggered
- **Then** all items SHALL eventually be imported
- **And** no duplicates SHALL be created
