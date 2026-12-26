# toast-migration Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: `ActiveCombatView` renders shared Toast component

The system SHALL render `<Toast toast={toast} />` from `lib/components/Toast.tsx` in place of the inline fixed div.

#### Scenario: Toast is shown when toast state is set

- **Given** `ActiveCombatView` is rendered with a `combat` prop where `toast = { message: 'Combat saved!', type: 'success' }`
- **When** the component renders
- **Then** an element with `role="status"` containing the text `'Combat saved!'` is present in the DOM

#### Scenario: No toast shown when toast is null

- **Given** `ActiveCombatView` is rendered with `combat.toast = null`
- **When** the component renders
- **Then** no element with `role="status"` is present in the DOM

### Requirement: `QuickCombatantModal` renders shared Toast component

The system SHALL render `<Toast toast={toast} />` from `lib/components/Toast.tsx` in place of its inline fixed div.

#### Scenario: Toast shown after monster added successfully

- **Given** the modal is open with monster templates loaded and `enableToast` is `true` (default)
- **When** the user clicks "Add" on a monster
- **Then** an element with `role="status"` containing `"<name> added successfully"` appears

#### Scenario: Toast shown after character added successfully

- **Given** the modal is open with character templates loaded and `enableToast` is `true` (default)
- **When** the user clicks "Add" on a character
- **Then** an element with `role="status"` containing `"<name> added successfully"` appears

#### Scenario: Toast shown on add error regardless of `enableToast`

- **Given** the modal is open and `onAddMonster` throws an error, with `enableToast = false`
- **When** the user clicks "Add" on a monster
- **Then** an element with `role="status"` containing `'Failed to add monster'` appears

### Requirement: `UseCombatReturn` exposes `showToast` instead of `setToast`

The system SHALL expose `showToast(message: string, type: 'success' | 'error') => void` on `UseCombatReturn` in place of `setToast`.

#### Scenario: `showToast` function is available on the combat hook return

- **Given** `useCombat()` is called
- **When** the return value is inspected
- **Then** it includes a `showToast` function and does not include `setToast`

### Requirement: `QuickCombatantModal` prop renamed from `showToast` to `enableToast`

The system SHALL accept `enableToast?: boolean` (default `true`) to control whether success toasts fire; error toasts fire unconditionally.

#### Scenario: Success toast suppressed when `enableToast` is false

- **Given** the modal is rendered with `enableToast={false}`
- **When** the user clicks "Add" on a monster
- **Then** no toast element with `role="status"` is shown for the success message

#### Scenario: Default `enableToast` shows toast

- **Given** the modal is rendered without the `enableToast` prop
- **When** the user clicks "Add" on a monster
- **Then** an element with `role="status"` containing the monster name appears

### Requirement: Reliability

#### Scenario: Rapid consecutive adds do not stack timers

- **Given** `useToast()` is used in `QuickCombatantModal`
- **When** the user clicks "Add" twice in quick succession
- **Then** only one toast is visible at a time and the previous dismiss timer is cancelled before the new one starts

> Implementation note: This is guaranteed by `useToast()`'s `useRef`-based timer cancellation (see `lib/components/Toast.tsx`). The `useToast` hook itself is the appropriate unit under test for this behaviour — integration-level tests for `QuickCombatantModal` need not duplicate it. A regression test should be added to `Toast.tsx`'s own test suite if one does not already exist.

### Requirement: Performance

> No latency budget applies — toast rendering is synchronous and trivial.

### Requirement: Security

> No access-control or auth concerns. See functional scenarios above for all behavioral coverage.
