# character-test-helpers Specification

## Purpose

Defines generic D&D 5e character test-helper factories in `tests/helpers/characterTestHelpers.ts`, their scope comment, and backward-compatible re-exports in `tests/unit/import/testFactories.ts` and `tests/helpers/dndBeyondImport.ts`.

## Requirements

### Requirement: `createAbilityScores` factory

The system SHALL provide a `createAbilityScores(partial?)` factory in `tests/helpers/characterTestHelpers.ts` that returns a complete `AbilityScores` object with all six stats defaulting to 10, with any provided fields overriding the defaults.

#### Scenario: Default ability scores

- **Given** no partial overrides are supplied
- **When** `createAbilityScores()` is called
- **Then** returns `{ strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10 }`

#### Scenario: Partial override

- **Given** a partial object `{ dexterity: 17, charisma: 21 }` is supplied
- **When** `createAbilityScores({ dexterity: 17, charisma: 21 })` is called
- **Then** returns an object with dex 17, charisma 21, and all other stats at 10

### Requirement: `createClassEntry` factory

The system SHALL provide a `createClassEntry(className, level)` factory in `tests/helpers/characterTestHelpers.ts` that returns a `CharacterClass` object matching the shape defined in `lib/types.ts`.

#### Scenario: Single class entry

- **Given** className `"Fighter"` and level `5`
- **When** `createClassEntry("Fighter", 5)` is called
- **Then** returns `{ class: "Fighter", level: 5 }`

#### Scenario: Multiclass entry

- **Given** className `"Warlock"` and level `3`
- **When** used alongside another `createClassEntry` in an array
- **Then** produces a valid multiclass array accepted by character validators

### Requirement: `createCharacterData` factory (moved from `dndBeyondImport.ts`)

The system SHALL provide a `createCharacterData(partial?)` factory in `tests/helpers/characterTestHelpers.ts` that returns a complete `ImportedCharacterDraft` with sensible defaults, with any provided fields overriding the defaults. This is a verbatim move of `createImportedCharacterDraft` from `tests/helpers/dndBeyondImport.ts`, renamed to reflect its generic 5e scope.

#### Scenario: Default character data

- **Given** no partial overrides
- **When** `createCharacterData()` is called
- **Then** returns a valid `ImportedCharacterDraft` with the same defaults as the previous `createImportedCharacterDraft`

#### Scenario: Partial override

- **Given** a partial `{ name: "Thorn", hp: 50 }`
- **When** `createCharacterData({ name: "Thorn", hp: 50 })` is called
- **Then** returns a character with name "Thorn", hp 50, and all other fields at their defaults

### Requirement: scope-defining header comment in `characterTestHelpers.ts`

The system SHALL include a header comment at the top of `tests/helpers/characterTestHelpers.ts` that:
- States this file contains generic D&D 5e character shape factories
- Explicitly states that DnD Beyond-specific raw shapes do NOT belong here
- Notes that future import sources (Roll20, etc.) should add to this file when creating factories for the normalized output shape

#### Scenario: Header comment present

- **Given** `tests/helpers/characterTestHelpers.ts` is opened
- **When** the first lines are read
- **Then** a comment block defining the file's scope is present before any imports or exports

### Requirement: `testFactories.ts` re-exports

The system SHALL re-export all factories from `tests/helpers/characterTestHelpers.ts` via `tests/unit/import/testFactories.ts` so existing test files importing from `testFactories.ts` continue to work.

#### Scenario: Backward-compatible re-export

- **Given** a test file imports `createCharacterData` from `@/tests/unit/import/testFactories`
- **When** the import is resolved
- **Then** the factory from `characterTestHelpers.ts` is used without error

### Requirement: `createImportedCharacterDraft` retained as alias in `dndBeyondImport.ts`

`tests/helpers/dndBeyondImport.ts` SHALL re-export `createCharacterData` as `createImportedCharacterDraft` as a backward-compatible alias while `createCharacterData` from `characterTestHelpers.ts` remains the canonical name.

#### Scenario: Alias import resolves to `createCharacterData`

- **Given** a test file imports `createImportedCharacterDraft` from `@/tests/helpers/dndBeyondImport`
- **When** `createImportedCharacterDraft()` is called
- **Then** it invokes `createCharacterData` from `tests/helpers/characterTestHelpers.ts` and returns a valid `ImportedCharacterDraft`
