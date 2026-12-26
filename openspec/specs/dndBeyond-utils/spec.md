# dndBeyond-utils Specification

## Purpose

Provide DnD Beyond-specific shared import helpers in `lib/import/dndBeyond-utils.ts` without mixing in provider-agnostic utilities.

## Requirements

### Requirement: DnD Beyond shared helpers module

The system SHALL provide `lib/import/dndBeyond-utils.ts` exporting `ABILITY_ID_MAP`, `indexStatValues`, `resolveAbilityScore`, and `sumModifierBonusesBySubtype` as named exports.

#### Scenario: ABILITY_ID_MAP is accessible

- **Given** `lib/import/dndBeyond-utils.ts` exists
- **When** `ABILITY_ID_MAP` is imported and inspected
- **Then** it maps stat IDs 1–6 to the six D&D ability names: `strength`, `dexterity`, `constitution`, `intelligence`, `wisdom`, `charisma`

#### Scenario: sumModifierBonusesBySubtype aggregates correctly

- **Given** `lib/import/dndBeyond-utils.ts` exists
- **When** `sumModifierBonusesBySubtype` is called with a list of modifiers
- **Then** it sums numeric values for `bonus` and `set-base` modifiers grouped by `subType`

#### Scenario: Module avoids redefining generic D&D math

- **Given** `lib/import/dndBeyond-utils.ts` is inspected
- **When** its helper definitions and imports are reviewed
- **Then** generic D&D math helpers remain in `lib/import/utils.ts` rather than being redefined inline

### Requirement: `flattenModifiers()` exported from `dndBeyond-utils.ts`

The system SHALL export `flattenModifiers()` from `lib/import/dndBeyond-utils.ts` to collect all modifier arrays from a `modifierGroups` record into a single flat array of `DndBeyondModifier`.

#### Scenario: Function accessible to extraction modules

- **Given** an import module needing flattened DnD Beyond modifiers
- **When** it imports `{ flattenModifiers }` from `lib/import/dndBeyond-utils.ts`
- **Then** `flattenModifiers` returns all non-null modifier arrays concatenated into a single flat array

#### Scenario: Main orchestrator uses shared flattenModifiers

- **Given** `lib/dndBeyondCharacterImport.ts` imports `flattenModifiers` from `./import/dndBeyond-utils`
- **When** `normalizeDndBeyondCharacter()` normalizes a payload with grouped modifiers
- **Then** all modifier groups are flattened and applied consistently

### Requirement: `collectModifierSubtypeSet` exported from `dndBeyond-utils.ts`

The system SHALL export `collectModifierSubtypeSet` from `lib/import/dndBeyond-utils.ts`.

#### Scenario: Collects matching modifier subtypes into a Set

- **Given** a list of DnD Beyond modifier objects, a predicate function, and a subtype mapping function
- **When** `collectModifierSubtypeSet(modifiers, predicate, mapSubtype)` is called
- **Then** it returns a `Set<string>` containing only the mapped subtypes for modifiers that satisfy the predicate, with empty strings excluded

### Requirement: `dndBeyond-utils.ts` contains only DnD Beyond-specific code

The system SHALL ensure `lib/import/dndBeyond-utils.ts` exports no provider-agnostic utilities (`isPresent`, `escapeRegExp`, and `ABILITY_KEYS` are excluded).

#### Scenario: Generic utilities are not exported

- **Given** `lib/import/dndBeyond-utils.ts` is inspected
- **When** its named exports are listed
- **Then** `isPresent`, `escapeRegExp`, and `ABILITY_KEYS` are not exported from `lib/import/dndBeyond-utils.ts`
