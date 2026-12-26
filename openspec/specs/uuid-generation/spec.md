# uuid-generation Specification

## Purpose

Generate RFC 4122 v4 UUIDs for entity IDs and E2E test helpers using Node's built-in `crypto.randomUUID()` without depending on the `uuid` npm package.

## Requirements

### Requirement: UUID generation uses Node built-in instead of the `uuid` package

The system SHALL generate RFC 4122 v4 UUIDs for entity IDs using `crypto.randomUUID()` from Node's built-in `crypto` module, with no dependency on the `uuid` npm package.

#### Scenario: Monster import generates a valid UUID id

- **Given** a raw monster JSON object is passed to `transformMonster()`
- **When** the function executes
- **Then** the returned object has an `id` field matching `/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i`

#### Scenario: Spell transform generates a valid UUID id

- **Given** a raw spell JSON object is passed to `transformSpell()`
- **When** the function executes
- **Then** the returned object has an `id` field matching the RFC 4122 v4 pattern

#### Scenario: Spell helper generates a valid UUID id

- **Given** `spell-helpers.ts` constructs a spell object
- **When** the object is created
- **Then** the `id` field matches the RFC 4122 v4 pattern

#### Scenario: E2E test action helper generates a UUID

- **Given** the E2E `actions.ts` helper runs
- **When** it calls `randomUUID()`
- **Then** the result is a valid RFC 4122 v4 UUID string

#### Scenario: E2E isolation token strips hyphens correctly

- **Given** `isolation.ts` generates an isolation token
- **When** it calls `randomUUID().replace(/-/g, "")`
- **Then** the result is a 32-character lowercase hexadecimal string (no hyphens)

### Requirement: Reliability

The system SHALL generate UUIDs from the platform CSPRNG via Node's built-in `crypto.randomUUID()`.

#### Scenario: UUID generation is cryptographically random

- **Given** the system is running on Node 25.6.1
- **When** `crypto.randomUUID()` is called
- **Then** the output is drawn from the platform CSPRNG (same guarantee as `uuid` v4), confirmed by Node.js documentation and implementation

### Requirement: Operability

The repository SHALL contain no imports of the `uuid` npm package and SHALL omit `uuid` and `@types/uuid` from `package.json` and `package-lock.json`.

#### Scenario: No uuid references remain after migration

- **Given** the migration is applied
- **When** `grep -r "from 'uuid'\|from \"uuid\"\|require('uuid')\|require(\"uuid\")" --include="*.ts" --include="*.tsx" --include="*.js"` is run from the project root (excluding node_modules)
- **Then** the command returns zero matches

#### Scenario: Package install succeeds cleanly

- **Given** `uuid` and `@types/uuid` are removed from `package.json`
- **When** `npm install` is run
- **Then** it exits with code 0 and `package-lock.json` contains no `uuid` entries
