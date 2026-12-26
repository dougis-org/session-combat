# profile-settings Specification

## Purpose

Define the `/profile` page, where a signed-in user views and edits dice, chat, combat, and help preferences, and the User Menu entry that opens it. It also defines the valid dice color, surface, and material values and how edits are applied and synced.

## Requirements

### Requirement: Profile Page

The system SHALL provide a profile settings page that allows authenticated users to view
and modify their preferences, including a toggle for `combat.autoScrollToNextCombatant`
presented alongside the existing dice and chat preference controls.

#### Scenario: Navigate to profile page

- **Given** an authenticated user is on any page with the navigation bar
- **When** they open the User Menu and click "Profile & Settings"
- **Then** they are navigated to the `/profile` route and see their current preferences.

#### Scenario: Edit dice preferences

- **Given** an authenticated user is on the `/profile` page
- **When** they toggle "Send rolls to chat", change the foreground/background color fields, or
  change the "Dice Surface"/"Dice Material" `<select>`s
- **Then** the `usePreferences` context updates immediately and syncs with the server.

#### Scenario: Edit combat auto-scroll preference

- **Given** an authenticated user is on the `/profile` page
- **When** they toggle "Auto-scroll to next combatant"
- **Then** the `usePreferences` context updates immediately and syncs with the server,
  matching the existing dice/chat toggle behavior.

#### Scenario: Access control

- **Given** an unauthenticated user
- **When** attempting to access the `/profile` route directly
- **Then** they are redirected to login by `<ProtectedRoute>`.

### Requirement: User Menu profile entry

The system SHALL display a "Profile & Settings" option in the User Menu, above "Logout".

#### Scenario: User Menu options

- **Given** an authenticated user clicks the User Menu trigger
- **When** the dropdown opens
- **Then** they see "Profile & Settings" above the "Logout" option.

### Requirement: Dice color preference

The system SHALL accept `dice.color` only as `null` (no custom color) or as an object with exactly the keys `foreground` and `background`, each a hex string in `#rgb` or `#rrggbb` form.

#### Scenario: Save valid color preference

- **Given** a PATCH request to `/api/me/preferences` containing `dice.color` set to
  `{ foreground: "#000000", background: "#ff0000" }` or `null`
- **When** the server processes the request
- **Then** the preference is validated by `schema.ts`, accepted, and saved to the user's profile.

#### Scenario: Invalid dice color object is rejected

- **Given** a PATCH request to `/api/me/preferences` containing `dice.color` as a value that is
  not `null` and either is missing `foreground`/`background`, carries an extra key, or has a
  field that fails the hex-color pattern
- **When** the server processes the request
- **Then** `validatePreferencePatch` rejects the entire body with an error and no write occurs;
  no partial repair of just the invalid field is attempted.

#### Scenario: Invalid dice colour input gives feedback and is not saved

- **Given** an authenticated user editing the foreground or background hex field on `/profile`
- **When** the current text is not a valid `#rgb` / `#rrggbb` hex string and is non-empty, or
  exactly one of the two fields is filled while the other is empty
- **Then** the affected field(s) show an invalid state (`aria-invalid` + a `role="alert"`
  helper) and `setPreference('dice.color', …)` is not called until both fields are valid and
  non-empty, or both are cleared.

### Requirement: Dice surface preference

The system SHALL accept `dice.surface` only as `null` (the default surface) or as one of the dice engine's `theme_surface` keys listed in `DICE_SURFACE_VALUES`: `default`, `blue-felt`, `red-felt`, `green-felt`, `taverntable`, `mahogany`, `stainless`, `cyberpunk`, `cagetown`.

#### Scenario: Save valid surface preference

- **Given** a PATCH request to `/api/me/preferences` containing `dice.surface` set to one of
  the `DICE_SURFACE_VALUES` members or `null`
- **When** the server processes the request
- **Then** the preference is validated by `schema.ts`, accepted, and saved to the user's
  profile.

#### Scenario: Reject unsupported surface value

- **Given** a PATCH request to `/api/me/preferences` containing a `dice.surface` value that is
  not a `DICE_SURFACE_VALUES` member or `null`
- **When** the server processes the request
- **Then** `validatePreferencePatch` rejects the body and no write occurs.

### Requirement: Dice material preference

The system SHALL accept `dice.material` only as `null` (the default material) or as `glass`, `none`, `metal`, or `wood`.

#### Scenario: Save valid material preference

- **Given** a PATCH request to `/api/me/preferences` containing `dice.material` set to one of
  `glass`, `none`, `metal`, `wood`, or `null`
- **When** the server processes the request
- **Then** the preference is validated by `schema.ts`, accepted, and saved to the user's profile.

#### Scenario: Reject unsupported material value

- **Given** a PATCH request to `/api/me/preferences` containing a `dice.material` value that is
  not one of the four supported values or `null`
- **When** the server processes the request
- **Then** `validatePreferencePatch` rejects the body and no write occurs.

### Requirement: Malformed dice preferences fall back to defaults

The system SHALL resolve a malformed stored dice preference to its default without affecting the other stored preferences.

#### Scenario: Malformed stored dice preference degrades to default

- **Given** a stored preferences document whose `dice.color`, `dice.surface`, or `dice.material`
  value is malformed, of the wrong shape, or (for `surface`/`material`) not in the current enum
- **When** `resolvePreferences` merges the stored document onto defaults
- **Then** the affected key resolves to its default (`null`) rather than throwing, independently
  of any other valid keys in the same document.

### Requirement: Optimistic update latency

Preference edits on `/profile` SHALL apply to the UI without perceivable latency.

#### Scenario: Latency budget

- **Given** an authenticated user updating preferences
- **When** clicking a checkbox on `/profile`
- **Then** the UI updates optimistically, relying on the `usePreferences` debounce
  mechanism for the network request.

### Requirement: Sync failure recovery

A preference sync that fails because of a network or server (5xx) error SHALL NOT lose the user's edit.

#### Scenario: Recovery behavior

- **Given** a network failure
- **When** the user changes a preference and the debounce fires
- **Then** `usePreferences` catches the error, retains the delta in its pending queue, and
  retries on the next preference change or hydration.

### Requirement: Help & Onboarding settings section

The system SHALL render a "Help & Onboarding" section on `/profile` with a "Show inline help hints" checkbox bound to `help.showInlineHints` and a "Reset dismissed tips" button bound to `help.dismissedTips`.

#### Scenario: Toggle inline hints

- **Given** `/profile` with `help.showInlineHints` true
- **When** the user unchecks "Show inline help hints"
- **Then** `setPreference('help.showInlineHints', false)` is called and the checkbox is unchecked

#### Scenario: Reset dismissed tips

- **Given** `help.dismissedTips` is `["a", "b"]`
- **When** the user clicks "Reset dismissed tips"
- **Then** `setPreference('help.dismissedTips', [])` is called and a status message "Dismissed tips reset" is announced

#### Scenario: Reset disabled when nothing dismissed

- **Given** `help.dismissedTips` is `[]`
- **When** `/profile` renders
- **Then** the "Reset dismissed tips" button is disabled
