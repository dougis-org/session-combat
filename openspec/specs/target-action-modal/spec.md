# target-action-modal Specification

## Purpose

Defines the targeting panel on a combatant card and the modal it opens for a target, where the DM applies damage or asks to add a condition. Damage to a target follows the same HP, death-save and concentration rules as damage to the current combatant.

## Requirements

### Requirement: Targeting panel extracted to `TargetingPanel`

The system SHALL render the "Add Target(s)" button, the target-selection panel
(two `TargetCheckboxColumn`s for Party and Enemies), the rendered target chips
with their hover tooltip, and the `TargetActionModal` wiring from a
`TargetingPanel` component. `TargetingPanel` SHALL own the `showTargeting`,
`selectedTargetId`, and `hoveredTargetId` state and receive `combatId`,
`combatant`, `allCombatants`, `onUpdate`, and `onUpdateCombatant` as props.

#### Scenario: Selecting targets updates the combatant

- **Given** a rendered `CombatantCard` with `allCombatants` provided and the targeting panel open
- **When** the user checks an enemy in the Enemies column
- **Then** `onUpdate` is called with `targetIds` including that combatant's id

#### Scenario: Clicking a target chip opens the target action modal

- **Given** a combatant with one entry in `targetIds`
- **When** the user clicks that target's chip
- **Then** `TargetActionModal` is rendered for that target

### Requirement: Target action modal shows the target and its actions

`TargetActionModal` SHALL open on a screen that shows the target's name, HP and AC
with "Apply Damage", "Add Condition" and "Cancel" buttons. "Add Condition" SHALL
ask its host to open the shared condition modal through `onRequestCondition`; the
modal SHALL NOT offer its own condition name or duration inputs.

#### Scenario: Initial screen renders target info and action buttons

- **Given** `TargetActionModal` is rendered with a target (name="Goblin Target", hp=7, maxHp=7, ac=13)
- **When** the component mounts
- **Then** it shows "Goblin Target", "HP: 7/7" and "AC: 13"
- **And** the "Apply Damage", "Add Condition" and "Cancel" buttons are present

#### Scenario: Cancel button calls onClose

- **Given** the modal is on the initial screen
- **When** the user clicks "Cancel"
- **Then** `onClose` is called

#### Scenario: Add Condition delegates to the host

- **Given** the modal is on the initial screen
- **When** the user clicks "Add Condition"
- **Then** `onRequestCondition` is called once
- **And** no condition name or duration input appears in the modal

### Requirement: Target action modal submits validated damage

The damage screen of `TargetActionModal` SHALL collect a damage amount and an
optional damage type and pass both to `onApplyDamage`. It SHALL reject an amount
that is not a positive whole number with an alert.

#### Scenario: Apply Damage button transitions to damage screen

- **Given** the modal is on the initial screen
- **When** the user clicks "Apply Damage"
- **Then** the initial action buttons are no longer in the document
- **And** a number input with placeholder "Damage amount" and a "Damage type" combobox are present

#### Scenario: Damage flow submits correct values to onApplyDamage

- **Given** the modal is on the damage screen
- **When** the user types "5" and selects "fire" as the damage type
- **Then** the Apply button label includes "(fire)"
- **When** the user clicks the Apply button
- **Then** `onApplyDamage` is called with `(5, 'fire')`

#### Scenario: Damage flow with no type selected submits empty string type

- **Given** the modal is on the damage screen
- **When** the user types "3", leaves the damage type unchanged, and clicks "Apply"
- **Then** `onApplyDamage` is called with `(3, '')`

#### Scenario: Malformed damage is rejected

- **Given** the modal is on the damage screen
- **When** the user enters `1.5`, `0` or `-2` and clicks "Apply"
- **Then** an alert is shown and `onApplyDamage` is not called

### Requirement: Applying damage to a target routes through the shared HP orchestrator

The system SHALL apply damage from `TargetActionModal` through the same
`applyHpChange` orchestrator used for the current combatant, so the target's
life-state and concentration transitions match the self path. The resulting
updates SHALL be passed to `onUpdateCombatant(targetId, ...)`, and any returned
history entry SHALL be pushed for the target. No CON-save prompt is shown for a
target; only its state is updated.

#### Scenario: Applying damage to a downed target adds a death-save failure

- **Given** a target player combatant with `lifeState: 'dying'`, `deathSaves: { successes: 0, failures: 0 }`
- **And** a `CombatantCard` for another combatant that targets it, with `onUpdateCombatant` provided
- **When** the user opens the target action modal and applies 5 untyped damage (non-critical, below the target's `maxHp`)
- **Then** `onUpdateCombatant` is called with the target id and an update that adds one death-save failure (matching `applyDamageWhileDowned(target, { critical: false, damage: 5 })`)

#### Scenario: Damaging a concentrating target to 0 clears its concentration

- **Given** a target combatant with `hp` 4, `concentratingOn: 'Haste'`, not downed
- **When** the user applies 10 untyped damage to it via the target action modal
- **Then** `onUpdateCombatant` is called with the target id and an update containing `hp: 0`, `concentratingOn: undefined`, and `pendingConSaveDC: undefined`

#### Scenario: Damaging a concentrating target above 0 records a pending CON save on the target

- **Given** a target combatant with `hp` 30, `concentratingOn: 'Haste'`
- **When** the user applies 12 untyped damage to it via the target action modal
- **Then** `onUpdateCombatant` is called with the target id and an update containing `pendingConSaveDC` equal to `calcConSaveDC(12)`
- **And** no `onConSaveRequired` callback is invoked for the target

#### Scenario: Target HP history is recorded on an effective change

- **Given** a target combatant with `hp` 10 that is not immune to the applied damage
- **When** the user applies 4 untyped damage to it via the target action modal
- **Then** an HP-history entry for `combatId` + target id is pushed with `type: 'damage'`, `amount: 4`, `hp: 10`

#### Scenario: Immune target takes no damage and records no history

- **Given** a target combatant immune to `fire`
- **When** the user applies 9 `fire` damage to it via the target action modal
- **Then** `onUpdateCombatant` is called with `hp` unchanged and no HP-history entry is pushed
