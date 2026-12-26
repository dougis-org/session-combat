# spell-import-ui Specification

## Purpose

Defines the admin-only `/spells/import` interface for triggering and monitoring incremental spell imports from the open5e API.

## Requirements

### Requirement: Spell Import UI

The system SHALL provide an admin-only web interface for importing spells from open5e.

#### Scenario: Access import page

- **Given** an admin user
- **When** they navigate to /spells/import
- **Then** the system SHALL display the spell import page with sync controls

#### Scenario: Access import page non-admin

- **Given** a non-admin user
- **When** they navigate to /spells/import
- **Then** the system SHALL return 403 or redirect to unauthorized

#### Scenario: Trigger spell sync

- **Given** an admin user on /spells/import
- **When** they click "Sync from open5e"
- **Then** the system SHALL call POST /api/import/open5e with { type: "spells" }
- **And** display progress or completion status

#### Scenario: Sync adds net-new spells only

- **Given** some spells already synced from open5e
- **When** admin triggers sync again
- **Then** only net-new spells SHALL be added
- **And** existing spells SHALL be skipped

#### Scenario: Sync handles API errors

- **Given** open5e API returns error during sync
- **When** admin triggers sync
- **Then** the system SHALL display error message
- **And** partial progress SHALL be preserved (restartable)
