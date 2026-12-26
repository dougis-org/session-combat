# encounter-storage-callers Specification

## Purpose

Require Encounter storage callers to import repository functions directly from `lib/storage/encounterRepo.ts` and ensure `encounterRepo.saveEncounters` calls its module-local `saveEncounter` directly without importing the `@/lib/storage` facade.

## Requirements

### Requirement: Encounter callers import encounterRepo directly

The system SHALL have every Encounter storage caller invoke `lib/storage/encounterRepo.ts` functions via a direct import, instead of via the `storage` facade from `@/lib/storage`.

#### Scenario: Pure-Encounter caller has no remaining facade import

- **Given** `app/api/encounters/[id]/route.ts`, `app/api/encounters/route.ts`, `app/api/campaigns/[id]/encounters/route.ts`, and `lib/scripts/backfillCampaignEncounters.ts`
- **When** the file's imports and Encounter-related call sites are inspected
- **Then** each file imports the specific Encounter functions it calls (`loadEncounters`, `saveEncounter`, `deleteEncounter`, `loadEncountersByIds`, `addEncounterToCampaign` as applicable) from `@/lib/storage/encounterRepo` (or relative `../storage/encounterRepo`), calls them unqualified, and contains no import of `@/lib/storage`

#### Scenario: Multi-domain caller imports saveEncounter directly from encounterRepo

- **Given** `app/api/campaigns/global/[id]/copy/route.ts`, which performs campaign-template, membership, campaign, guide, and encounter operations
- **When** the file's imports and call sites are inspected
- **Then** it imports `saveEncounter` directly from `@/lib/storage/encounterRepo` alongside narrow repository imports for the other domains and calls `saveEncounter(...)` unqualified without importing `@/lib/storage`

### Requirement: encounterRepo.saveEncounters calls the local saveEncounter directly

The system SHALL have `lib/storage/encounterRepo.ts`'s `saveEncounters` function call its own module-local `saveEncounter` function directly, and SHALL NOT import `@/lib/storage` from `lib/storage/encounterRepo.ts`.

#### Scenario: No self-referential facade import remains

- **Given** `lib/storage/encounterRepo.ts`
- **When** its `saveEncounters` function body and its top-level imports are inspected
- **Then** `saveEncounters` invokes `saveEncounter(encounter)` (the function defined earlier in the same file) for each item, and the file contains no `import { storage } from "@/lib/storage"` statement

#### Scenario: saveEncounters behavior and telemetry are unchanged

- **Given** `tests/unit/lib/storage/encounterRepo.test.ts`'s coverage of `saveEncounters`
- **When** the test suite is run
- **Then** it passes with per-item `saveEncounter` invocation and `runStorageOp` telemetry ("saveEncounter", collection "encounters")
