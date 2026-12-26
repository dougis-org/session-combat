# dndbeyond-test-helpers Specification

## Purpose

Provide raw DnD Beyond API modifier factories in `tests/helpers/dndBeyondTestHelpers.ts` and Open5E test helpers in `tests/helpers/open5eTestHelpers.ts`, each with explicit scope-defining header comments.

## Requirements

### Requirement: `createModifier` factory

The system SHALL provide a `createModifier(type, subType, value?)` factory in `tests/helpers/dndBeyondTestHelpers.ts` that returns a single `DndBeyondModifier`-shaped object matching the interface used by `dndBeyond-utils.ts`.

#### Scenario: Bonus modifier with value

- **Given** type `"bonus"`, subType `"armor-class"`, value `2`
- **When** `createModifier("bonus", "armor-class", 2)` is called
- **Then** returns `{ type: "bonus", subType: "armor-class", fixedValue: null, value: 2 }`

#### Scenario: Set modifier with fixedValue

- **Given** type `"set"`, subType `"unarmored-armor-class"`, value `13`
- **When** `createModifier("set", "unarmored-armor-class", 13)` is called
- **Then** returns an object with `fixedValue: 13` and `value: null` (set modifiers use fixedValue)

#### Scenario: Modifier with null value

- **Given** type `"bonus"`, subType `"armor-class"`, no value supplied
- **When** `createModifier("bonus", "armor-class")` is called
- **Then** returns a modifier with both `fixedValue` and `value` as null

### Requirement: `createModifierList` factory

The system SHALL provide a `createModifierList(...modifiers)` factory in `tests/helpers/dndBeyondTestHelpers.ts` that accepts any number of modifier objects and returns them as an array.

#### Scenario: Multiple modifiers

- **Given** two modifier objects created via `createModifier`
- **When** `createModifierList(mod1, mod2)` is called
- **Then** returns `[mod1, mod2]`

#### Scenario: Empty modifier list

- **Given** no arguments
- **When** `createModifierList()` is called
- **Then** returns `[]`

### Requirement: `open5eTestHelpers.ts` exports and scope header

The system SHALL provide Open5E test helpers in `tests/helpers/open5eTestHelpers.ts` exporting `createTestCreature`, `createTestSpell`, `createMockFetch`, `createMockClient`, `SAMPLE_CREATURE`, and `SAMPLE_SPELL`, preceded by a scope-defining header comment.

#### Scenario: All Open5E exports are available

- **Given** `tests/helpers/open5eTestHelpers.ts` exists
- **When** any test imports `createTestCreature`, `createTestSpell`, `createMockFetch`, `createMockClient`, `SAMPLE_CREATURE`, or `SAMPLE_SPELL` from `tests/helpers/open5eTestHelpers.ts`
- **Then** the import resolves correctly

#### Scenario: Header comment present

- **Given** `tests/helpers/open5eTestHelpers.ts` is opened
- **When** the first lines are read
- **Then** a comment block is present stating this file is for Open5E-specific test shapes only

### Requirement: scope-defining header comment in `dndBeyondTestHelpers.ts`

The system SHALL include a header comment at the top of `tests/helpers/dndBeyondTestHelpers.ts` that:
- States this file contains raw DnD Beyond API shape factories
- Explicitly states that normalized 5e output shapes do NOT belong here (those go in `characterTestHelpers.ts`)
- Notes that DnD Beyond-specific modifier, inventory, and stat-block raw shapes belong here

#### Scenario: Header comment present

- **Given** `tests/helpers/dndBeyondTestHelpers.ts` is opened
- **When** the first lines are read
- **Then** a comment block defining the file's scope is present before any imports or exports
