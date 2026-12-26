# condition-catalog Specification

## Purpose

Persist and seed the default D&D 5e condition catalog in MongoDB, expose it in the Add Condition modal dropdown with auto-populated descriptions and custom fallback, and display condition descriptions inline on combatant cards.

## Requirements

### Requirement: Default condition catalog storage

The system SHALL persist a catalog of standard D&D 5e conditions plus commonly-needed spell/feature-inflicted status effects (name + description) in a dedicated MongoDB collection, seeded by a script rather than hardcoded in application code. The catalog contains 19 entries: the 15 standard conditions plus Slowed, Confused, Turned, and Banished (which carries `removedFromPlay`).

#### Scenario: Catalog is readable after seeding

- **Given** the `conditionCatalog` collection has been populated by the seed script with all 19 default conditions
- **When** `storage.loadConditionCatalog()` is called
- **Then** it returns all 19 entries, each with a non-empty `name` and `description`

#### Scenario: Re-running the seed script is idempotent

- **Given** the `conditionCatalog` collection already contains the seeded 19 conditions
- **When** the seed script is run again
- **Then** the collection still contains exactly 19 entries (upserted by name, not duplicated)

### Requirement: Slowed, Confused, and Turned in the default condition catalog

The system SHALL include Slowed, Confused, and Turned as default catalog conditions, each with a non-empty SRD-style `name` and `description`, sourced from `CONDITION_CATALOG` alongside the existing 15 standard conditions.

#### Scenario: New conditions present after seeding

- **Given** the seed script has been run against `CONDITION_CATALOG`
- **When** `storage.loadConditionCatalog()` is called
- **Then** the result includes entries named "Slowed", "Confused", and "Turned", each with a non-empty `description`

#### Scenario: New conditions selectable from the condition dropdown

- **Given** the Add Condition modal is open for a combatant and the catalog has loaded successfully
- **When** the user selects "Slowed" (or "Confused", or "Turned") from the condition dropdown and clicks Add
- **Then** the combatant's conditions list includes a new `StatusCondition` with that `name` and `description` equal to the catalog's stored description for it — identical behavior to selecting any existing catalog condition (e.g. "Poisoned")

### Requirement: Condition dropdown with catalog descriptions

The system SHALL let a user select a standard condition from a dropdown when adding a condition to a combatant, auto-populating that condition's description, while still allowing a free-text "Custom" condition with no description.

#### Scenario: Selecting a catalog condition populates its description

- **Given** the Add Condition modal is open for a combatant and the catalog has loaded successfully
- **When** the user selects "Poisoned" from the condition dropdown and clicks Add
- **Then** the combatant's conditions list includes a new `StatusCondition` with `name: "Poisoned"` and `description` equal to the catalog's stored description for Poisoned

#### Scenario: Custom condition entry unchanged

- **Given** the Add Condition modal is open for a combatant and the catalog has loaded successfully
- **When** the user selects "Custom…" from the dropdown, types a free-text condition name, optionally sets a duration, and clicks Add
- **Then** the combatant's conditions list includes a new `StatusCondition` with the entered `name`, `description: ""`, and the entered `duration` (if any) — matching today's free-text validation rules (trimmed name 1–100 chars, optional duration 1–10,000)

#### Scenario: Catalog fetch failure falls back to custom entry

- **Given** the Add Condition modal is open for a combatant and the catalog fetch fails or returns zero entries
- **When** the modal finishes loading
- **Then** the dropdown is not shown (or is limited to "Custom…"), a muted note indicates no default conditions are loaded, and the user can still add a free-text condition exactly as in the Custom path

#### Scenario: Modal is usable while catalog is loading

- **Given** the Add Condition modal has just opened and the catalog fetch has not yet resolved
- **When** the user interacts with the modal before the fetch resolves
- **Then** the free-text/Custom entry path is already available and usable (the modal does not block on the catalog fetch)

### Requirement: Inline condition descriptions in the combatant card's expanded list

The system SHALL show each applied condition's description inline in the combatant card's existing collapsed/expandable "Conditions (N)" list when a description is present, without introducing a hover tooltip or a separate badge/chiclet element.

#### Scenario: Description shown inline for catalog conditions

- **Given** a combatant has a condition applied whose `description` is non-empty (e.g., selected from the catalog)
- **When** the DM expands the "Conditions (N)" list on that combatant's card
- **Then** the condition's row shows its name, duration (if set), and its description text, with no hover interaction required

#### Scenario: No description line for custom conditions

- **Given** a combatant has a condition applied whose `description` is empty (e.g., a free-text Custom condition)
- **When** the DM expands the "Conditions (N)" list on that combatant's card
- **Then** the condition's row shows its name and duration (if set) exactly as today, with no extra blank description line

### Requirement: Performance

The Add Condition modal SHALL keep the custom condition entry path immediately interactive while the catalog fetch is in flight.

#### Scenario: Modal is usable while catalog is loading

- **Given** the Add Condition modal has just opened and the catalog request has not yet resolved
- **When** the user types a custom condition name and submits
- **Then** the custom condition is added immediately without waiting for the catalog fetch to complete

### Requirement: Security

The system SHALL project catalog entries to only their typed fields and render descriptions as plain text without HTML injection.

#### Scenario: Catalog entry fields are rendered as plain text

- **Given** a `conditionCatalog` document contains extra/unexpected fields or a `description` containing HTML-like text (e.g. `<b>test</b>`)
- **When** the catalog is read via `storage.loadConditionCatalog()` and rendered in the dropdown or the inline description line
- **Then** the API response and repo return only the typed `{ name, description }` shape (extra fields dropped), and the description renders as literal text with no HTML injected into the DOM

### Requirement: Reliability

The Add Condition modal SHALL gracefully degrade to custom-only entry when the catalog request fails or returns empty.

#### Scenario: Recovery behavior

- **Given** the catalog fetch fails or returns an empty array
- **When** the Add Condition modal finishes loading
- **Then** no unhandled error is thrown and the user can still enter and submit a custom condition
