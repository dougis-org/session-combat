# import-utils Specification

## Purpose

Provide provider-agnostic D&D math, string normalization, damage-type validation, and generic helper exports in `lib/import/utils.ts` without coupling to any specific import provider.

## Requirements

### Requirement: Generic D&D math helpers module

The system SHALL provide `lib/import/utils.ts` exporting `getAbilityModifier` and `getProficiencyBonus` as named exports with no DnD Beyond-specific types in their signatures.

#### Scenario: Ability modifier calculation

- **Given** `lib/import/utils.ts` exists
- **When** `getAbilityModifier(10)` is called
- **Then** it returns `0` (standard D&D formula: `floor((score - 10) / 2)`)

#### Scenario: Proficiency bonus calculation

- **Given** `lib/import/utils.ts` exists
- **When** `getProficiencyBonus(1)` is called
- **Then** it returns `2`; when called with `5` it returns `3`; with `9` returns `4`

#### Scenario: No DnD Beyond types in signature

- **Given** `lib/import/utils.ts` is inspected
- **When** the function signatures of `getAbilityModifier` and `getProficiencyBonus` are reviewed
- **Then** neither function references any type from `DndBeyondCharacterData` or any other provider-specific type

### Requirement: Generic import helpers module

The system SHALL provide `lib/import/utils.ts` exporting string deduplication, string formatting, and damage type validation utilities as named exports.

#### Scenario: String deduplication

- **Given** `lib/import/utils.ts` exists
- **When** `dedupeStrings(["a", "b", "a", null, "c", "b"])` is called
- **Then** it returns `["a", "b", "c"]` (falsy values filtered, Set-based dedup)

#### Scenario: String titleization with hyphen handling

- **Given** `lib/import/utils.ts` exists
- **When** `titleize("half-elf")` is called
- **Then** it returns `"Half Elf"`; `titleize("warrior_cleric")` returns `"Warrior Cleric"`

#### Scenario: Canonical damage type names

- **Given** `lib/import/utils.ts` exists
- **When** `DAMAGE_TYPE_NAMES` is inspected
- **Then** it is a readonly Set containing: "acid", "bludgeoning", "cold", "fire", "force", "lightning", "necrotic", "piercing", "poison", "psychic", "radiant", "slashing", "thunder" (13 canonical D&D damage types)

#### Scenario: Damage type modifier identification

- **Given** `lib/import/utils.ts` exists
- **When** `isDamageTypeModifier({ subType: "fire" })` is called
- **Then** it returns `true`; when called with `{ subType: "saving-throws" }` it returns `false`

#### Scenario: Modifier category normalization

- **Given** `lib/import/utils.ts` exists
- **When** `normalizeModifierCategory("fire-damage")` is called
- **Then** it returns `"fire damage"` (lowercase, hyphens to spaces)

### Requirement: DAMAGE_TYPE_NAMES as central canonical reference

`DAMAGE_TYPE_NAMES` in `lib/import/utils.ts` SHALL be the single source of truth for damage type validation, usable by any API provider (D&D Beyond, Open5E, etc.).

#### Scenario: Damage type validation across providers

- **Given** `DAMAGE_TYPE_NAMES` is used by both D&D Beyond import and Open5E adapter
- **When** either provider returns a damage type string
- **Then** the same `DAMAGE_TYPE_NAMES` Set validates it without provider-specific copies

### Requirement: `ModifierLike` interface exported from `utils.ts`

The system SHALL export a `ModifierLike` interface from `lib/import/utils.ts` with the shape `{ subType?: string | null; friendlySubtypeName?: string | null }`.

#### Scenario: Generic modifier object satisfies `ModifierLike`

- **Given** any object with optional `subType` and `friendlySubtypeName` string fields
- **When** passed to `isDamageTypeModifier()`
- **Then** TypeScript accepts it without a cast and the function returns the correct boolean

#### Scenario: `DndBeyondModifier` satisfies `ModifierLike` structurally

- **Given** a value typed as `DndBeyondModifier`
- **When** passed to `isDamageTypeModifier()`
- **Then** TypeScript compiles without error at all existing call sites in `lib/dndBeyondCharacterImport.ts`

### Requirement: `isPresent<T>()` exported from `utils.ts`

The system SHALL export `isPresent<T>()` from `lib/import/utils.ts`.

#### Scenario: Happy path — non-null value

- **Given** any non-null, non-undefined value
- **When** passed to `isPresent()`
- **Then** returns `true` and the type is narrowed to `T`

#### Scenario: Null/undefined values

- **Given** `null` or `undefined`
- **When** passed to `isPresent()`
- **Then** returns `false`

### Requirement: `escapeRegExp()` exported from `utils.ts`

The system SHALL export `escapeRegExp()` from `lib/import/utils.ts`.

#### Scenario: String with regex special characters

- **Given** a string containing `.`, `*`, `+`, `(`, `)`, etc.
- **When** passed to `escapeRegExp()`
- **Then** returns the string with all special characters backslash-escaped

### Requirement: `ABILITY_KEYS` exported from `utils.ts`

The system SHALL export `ABILITY_KEYS` as a `ReadonlyArray<keyof AbilityScores>` from `lib/import/utils.ts` containing `["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"]` in that order.

#### Scenario: Correct values and type

- **Given** the exported `ABILITY_KEYS` constant
- **When** inspected at compile time and runtime
- **Then** it has exactly 6 elements in strength→charisma order, typed as `ReadonlyArray<keyof AbilityScores>`

### Requirement: `isDamageTypeModifier` parameter type

The system SHALL accept any `ModifierLike` value (not just `DndBeyondModifier`) for `isDamageTypeModifier()`.

#### Scenario: Parameter type widened

- **Given** `isDamageTypeModifier` in `lib/import/utils.ts`
- **When** the file is compiled
- **Then** there is no `import` statement referencing `DndBeyondModifier` or any symbol from `../dndBeyondCharacterImport` or any `dndBeyond-*` file
