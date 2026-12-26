# concentration-tracking Specification

## Purpose

Track spell concentration on combatants during active combat, compute and display Constitution saving throw DCs when concentrating combatants take damage, notify affected players, and clear concentration automatically at 0 HP or on demand.

## Requirements

### Requirement: Concentration badge renders when combatant is concentrating

The system SHALL display a visual badge showing the spell name on a combatant's card when `concentratingOn` is set.

#### Scenario: Concentration badge visible

- **Given** a combatant with `concentratingOn: "Hold Person"` is rendered in `CombatantCard`
- **When** the card renders
- **Then** a badge/pill displaying "Hold Person" is visible in the combatant row

#### Scenario: No badge when not concentrating

- **Given** a combatant with `concentratingOn` undefined
- **When** the card renders
- **Then** no concentration badge is present in the DOM

### Requirement: CON save DC is displayed on the card after the combatant takes damage while concentrating

The system SHALL set `pendingConSaveDC` on the combatant and render a DC prompt on the card when a concentrating combatant takes effective damage greater than zero.

#### Scenario: DC prompt appears after damage

- **Given** a combatant with `concentratingOn: "Fly"` and current HP > 0
- **When** damage is applied and `effectiveDamage > 0`
- **Then** `pendingConSaveDC` is set to `max(10, floor(effectiveDamage / 2))` and the card renders a DC prompt showing that value

#### Scenario: DC prompt absent when no concentration

- **Given** a combatant with `concentratingOn` undefined
- **When** damage is applied
- **Then** `pendingConSaveDC` is not set and no DC prompt is rendered

#### Scenario: DC prompt absent when damage is fully absorbed by immunity (effectiveDamage = 0)

- **Given** a combatant with `concentratingOn: "Web"` and immunity to the damage type
- **When** damage is applied and `effectiveDamage = 0`
- **Then** `pendingConSaveDC` is not set and no DC prompt is rendered

#### Scenario: DC prompt dismissed

- **Given** a combatant card showing `pendingConSaveDC: 14`
- **When** the DM clicks the dismiss (×) button on the DC prompt
- **Then** `pendingConSaveDC` is cleared and the DC prompt is removed from the card

#### Scenario: DC prompt auto-clears on next damage

- **Given** a combatant card showing `pendingConSaveDC: 12`
- **When** a second damage event is applied to the same combatant while concentrating
- **Then** the DC prompt updates to the new DC value for the latest hit

### Requirement: `calcConSaveDC` computes the correct DC

The system SHALL compute CON save DC as `max(10, floor(effectiveDamage / 2))`.

#### Scenario: Damage below threshold

- **Given** `effectiveDamage = 14`
- **When** `calcConSaveDC(14)` is called
- **Then** the result is `10` (floor(14/2) = 7, max(10,7) = 10)

#### Scenario: Damage at threshold

- **Given** `effectiveDamage = 20`
- **When** `calcConSaveDC(20)` is called
- **Then** the result is `10` (floor(20/2) = 10, max(10,10) = 10)

#### Scenario: Damage above threshold

- **Given** `effectiveDamage = 22`
- **When** `calcConSaveDC(22)` is called
- **Then** the result is `11` (floor(22/2) = 11, max(10,11) = 11)

#### Scenario: High damage

- **Given** `effectiveDamage = 50`
- **When** `calcConSaveDC(50)` is called
- **Then** the result is `25` (floor(50/2) = 25, max(10,25) = 25)

#### Scenario: Odd damage

- **Given** `effectiveDamage = 19`
- **When** `calcConSaveDC(19)` is called
- **Then** the result is `10` (floor(19/2) = 9 → max(10, 9) = 10)

### Requirement: CON save notification fires to DM and affected player

The system SHALL invoke `onConSaveRequired(dc)` on `CombatantCard` when a concentrating combatant takes `effectiveDamage > 0`. For player combatants, `ActiveCombatView` SHALL resolve the owning player from the combatant's character ID and POST a direct `CampaignMessage` with the CON save DC; no player message SHALL be sent for monster combatants.

#### Scenario: Notification fires for player combatant

- **Given** a concentrating combatant with `type: "player"` and `id: "character-abc123"`, with a matching `Character` in `characters[]` with `userId: "user-xyz"`, and `effectiveDamage > 0`
- **When** damage is applied and `onConSaveRequired(dc)` is invoked
- **Then** `ActiveCombatView` POSTs a `CampaignMessage` with `visibility: { scope: "direct", toUserId: "user-xyz" }` containing the CON save DC

#### Scenario: No player message for monster combatant

- **Given** a concentrating combatant with `type: "monster"` and `effectiveDamage > 0`
- **When** damage is applied and `onConSaveRequired(dc)` is invoked
- **Then** no direct-message campaign POST is made (DM-only alert only)

#### Scenario: No notification when damage is zero

- **Given** a concentrating combatant immune to the incoming damage type
- **When** damage is applied and `effectiveDamage = 0`
- **Then** `onConSaveRequired` is not called and no campaign message is posted

### Requirement: End Concentration clears state

The system SHALL clear `concentratingOn` and `pendingConSaveDC` from the combatant when the DM clicks "End Concentration" in `CombatantDetailPanel`.

#### Scenario: End Concentration button clears fields

- **Given** `CombatantDetailPanel` rendered with a combatant where `concentratingOn: "Silence"` and `pendingConSaveDC: 11`
- **When** the DM clicks "End Concentration"
- **Then** `onUpdate` is called with `concentratingOn: undefined` and `pendingConSaveDC: undefined`

### Requirement: Setting a new spell replaces the previous concentration

The system SHALL overwrite `concentratingOn` when the DM submits a new spell name, regardless of the current value.

#### Scenario: New spell overwrites old

- **Given** a combatant with `concentratingOn: "Hold Monster"`
- **When** the DM enters "Bless" in the spell name input and saves
- **Then** `onUpdate` is called with `concentratingOn: "Bless"` and the previous value is gone

### Requirement: Concentration auto-clears when combatant reaches 0 HP

The system SHALL clear `concentratingOn` and `pendingConSaveDC` when damage reduces the combatant's HP to 0.

#### Scenario: Auto-clear at 0 HP

- **Given** a combatant with `concentratingOn: "Entangle"`, `hp: 5`, and incoming `damage: 10`
- **When** damage is applied
- **Then** `hp = 0`, `concentratingOn` is undefined, and `pendingConSaveDC` is undefined

#### Scenario: Concentration preserved when HP > 0 after damage

- **Given** a combatant with `concentratingOn: "Entangle"`, `hp: 10`, and incoming `damage: 5`
- **When** damage is applied
- **Then** `hp = 5` and `concentratingOn` remains `"Entangle"`

### Requirement: `CombatantState` type carries optional concentration fields

The `CombatantState` interface SHALL include two new optional fields: `concentratingOn?: string` and `pendingConSaveDC?: number`. All existing code that constructs or spreads `CombatantState` is unaffected because both fields are optional.

#### Scenario: Existing combatant construction is unchanged

- **Given** `buildCombatantFromSource` is called with a monster or character source
- **When** the returned `CombatantState` is inspected
- **Then** `concentratingOn` and `pendingConSaveDC` are both `undefined` (absent), and no existing tests break

### Requirement: Reliability

Concentration state changes SHALL remain in-memory only without triggering storage writes, and zero effective damage SHALL NOT trigger a CON save.

#### Scenario: Immunity produces no CON save

- **Given** a concentrating combatant with immunity to the incoming damage type
- **When** damage is applied and `effectiveDamage` is `0`
- **Then** no `pendingConSaveDC` is set and `onConSaveRequired` is not invoked

#### Scenario: No DB write occurs during concentration state changes

- **Given** any concentration state update (set, clear, DC display)
- **When** the state change is applied
- **Then** no writes to `lib/storage.ts` or any MongoDB collection are made; all changes are in-memory only

### Requirement: Performance

The system SHALL compute concentration save DCs synchronously in constant time without I/O.

#### Scenario: Concentration check adds no latency

- **Given** a concentrating combatant taking damage
- **When** `calcConSaveDC` computes the save DC
- **Then** the DC is returned synchronously using O(1) arithmetic with no network or database I/O

### Requirement: Security

The system SHALL display the inline CON save DC prompt only within the DM-facing combatant card and SHALL direct player notifications solely to the affected player's `userId`.

#### Scenario: DC notification scoped to affected player

- **Given** a concentrating player combatant whose owning character has `userId: "user-xyz"`
- **When** a CON save notification is posted to the campaign message API
- **Then** the message uses `visibility: { scope: "direct", toUserId: "user-xyz" }` so other players cannot view it
