## ADDED Requirements

### Requirement: Help preference domain defaults

The system SHALL define `PreferenceValues.help` with `showInlineHints` defaulting to `true` and `dismissedTips` defaulting to an empty array, and `resolvePreferences` SHALL return those defaults for a missing or unset `help` domain.

#### Scenario: Defaults resolve

- **Given** a stored document with no `help` key
- **When** `resolvePreferences` runs
- **Then** `help.showInlineHints` is true and `help.dismissedTips` is `[]`

#### Scenario: Corrupt help values fall back per key

- **Given** a stored `help` with `showInlineHints: "yes"` and a valid `dismissedTips: ["a"]`
- **When** `resolvePreferences` runs
- **Then** `showInlineHints` is true and `dismissedTips` is `["a"]`

### Requirement: Help preferences are strictly validated

The system SHALL accept `help.showInlineHints` only as a boolean and `help.dismissedTips` only as an array of at most 50 unique strings, each 1 to 80 characters matching `^[A-Za-z0-9][A-Za-z0-9:_./#-]*$`, in `validatePreferencePatch` and `isValidPreferenceValue`.

#### Scenario: Valid help patch accepted

- **Given** a body `{ help: { showInlineHints: false, dismissedTips: ["dm-first-session"] } }`
- **When** `validatePreferencePatch` runs
- **Then** the result is ok and contains both keys

#### Scenario: Oversized or malformed tips rejected

- **Given** a `dismissedTips` of 51 entries, or one containing a duplicate, an empty string, a non-string, or an 81-character id
- **When** `validatePreferencePatch` runs
- **Then** the result is not ok with an error naming `help.dismissedTips`

### Requirement: Help preferences persist as sparse deltas

The system SHALL persist `help.*` values only when they differ from defaults, routing `showInlineHints: true` and `dismissedTips: []` to `$unset` in `partitionPreferenceDelta`, and SHALL sync both keys through `setPreference`.

#### Scenario: Default help values unset

- **Given** a delta `{ help: { showInlineHints: true, dismissedTips: [] } }`
- **When** `partitionPreferenceDelta` runs
- **Then** both `preferences.values.help.*` fields are in `unset` and `set` is empty

#### Scenario: Stored help values hydrate

- **Given** the server stores `help.showInlineHints: false` and `help.dismissedTips: ["a"]`
- **When** the provider hydrates for an authenticated user
- **Then** `preferences.help` equals those stored values

#### Scenario: Help keys round-trip through setPreference

- **Given** the preferences provider with an authenticated user
- **When** `setPreference('help.dismissedTips', ["a"])` is called and the debounce elapses
- **Then** the PATCH body contains `help.dismissedTips: ["a"]`
