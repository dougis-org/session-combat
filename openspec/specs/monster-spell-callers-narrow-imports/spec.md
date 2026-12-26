# monster-spell-callers-narrow-imports Specification

## Purpose

Defines direct repository imports (`monsterTemplateRepo` and `spellRepo`) for monster and spell API routes and `dedupeEngine.ts` instead of routing through the `storage` facade.

## Requirements

### Requirement: Callers use monsterTemplateRepo for Monster Template operations

The system SHALL route every Monster Template operation from monster API routes (`app/api/monsters/**`) and `lib/import/dedupeEngine.ts` through a direct `monsterTemplateRepo` import (`@/lib/storage/monsterTemplateRepo`) rather than through the `storage` facade.

#### Scenario: Creating a monster template calls monsterTemplateRepo directly

- **Given** a POST request to `app/api/monsters/route.ts` with a valid monster template payload
- **When** the route handler persists the new template
- **Then** it calls `monsterTemplateRepo.saveMonsterTemplate(...)`, not `storage.saveMonsterTemplate(...)`

#### Scenario: Dedupe check inside dedupeEngine.ts uses monsterTemplateRepo for the monster path

- **Given** `lib/import/dedupeEngine.ts`'s `shouldImport("monsters", name, source)` path checks for an existing monster template
- **When** the migration is applied
- **Then** it calls `monsterTemplateRepo.findMonsterByNameAndSource(...)`, not `storage.findMonsterByNameAndSource(...)`

#### Scenario: Bulk upload ingestion and compensating delete both use monsterTemplateRepo

- **Given** `app/api/monsters/upload/route.ts`'s `ingest` function bulk-inserts survivor templates and, on failure, deletes the generated batch
- **When** the migration is applied
- **Then** it calls `monsterTemplateRepo.saveManyMonsterTemplates(...)` and, on the compensating-delete path, `monsterTemplateRepo.deleteMonsterTemplatesByIds(...)`, not the `storage` equivalents

### Requirement: Callers use spellRepo for Spell Template operations

The system SHALL route every Spell Template operation from spell API routes (`app/api/spells/**`) and `lib/import/dedupeEngine.ts` through a direct `spellRepo` import (`@/lib/storage/spellRepo`) rather than through the `storage` facade.

#### Scenario: Loading a spell by id calls spellRepo directly

- **Given** a GET request to `app/api/spells/[id]/route.ts` for an existing spell id
- **When** the route handler loads the spell
- **Then** it calls `spellRepo.loadSpellById(...)`, not `storage.loadSpellById(...)`

#### Scenario: Dedupe check inside dedupeEngine.ts uses spellRepo for the spell path

- **Given** `lib/import/dedupeEngine.ts`'s `shouldImport("spells", name, source)` path checks for an existing spell template
- **When** the migration is applied
- **Then** it calls `spellRepo.spellExistsByNameAndSource(...)`, not `storage.spellExistsByNameAndSource(...)`

### Requirement: dedupeEngine.ts imports both repos without a shared abstraction

The system SHALL have `lib/import/dedupeEngine.ts` import both `monsterTemplateRepo` and `spellRepo` directly (no intermediate wrapper module), selecting the correct repo per call site based on the `collection` value (`"monsters"` vs `"spells"`).

#### Scenario: shouldImport dispatches to the correct repo per collection

- **Given** `shouldImport(collection, name, source)` is called with `collection === "spells"`
- **When** the function executes
- **Then** it calls `spellRepo.spellExistsByNameAndSource(name, source)` and does not reference `monsterTemplateRepo` in that branch
