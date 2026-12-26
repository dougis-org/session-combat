# onboarding-checklists Specification

## Purpose

Defines the dismissible, non-blocking `OnboardingChecklist` component and its role-aware DM First-Session and Player Join & Play checklists on `/campaigns` and `/invitations`, persisted via `preferences.help.dismissedTips`.

## Requirements

### Requirement: OnboardingChecklist renders as a collapsed, dismissible pill

The system SHALL provide `OnboardingChecklist` in `lib/components/help/OnboardingChecklist.tsx` rendering an inline pill, collapsed by default, showing the title, a completed/total step count, and a Dismiss button that persists `checklistId` via `preferences.help.dismissedTips`.

`OnboardingChecklist` SHALL reveal the subtitle, step completion badges, actionable step links, and optional help drawer trigger only while expanded, via a toggle button exposing `aria-expanded`. Expansion is local state and is not persisted.

#### Scenario: Render collapsed inline checklist

- **Given** preferences are `ready` and `help.dismissedTips` does not contain `onboarding:dm-first-session`
- **When** `OnboardingChecklist` renders with steps
- **Then** an inline `<section>` (not a modal overlay) displays only a pill with the title, a `done/total` count, and a Dismiss button, and no step list is in the DOM

#### Scenario: Expand and collapse

- **Given** a collapsed `OnboardingChecklist`
- **When** the user activates the title toggle
- **Then** the subtitle, each step's label, completion state and action link, and the guide trigger (only when the checklist configures a guide topic) are displayed, and activating the toggle again hides them

#### Scenario: Dismiss checklist and persist preference

- **Given** a visible (collapsed or expanded) `OnboardingChecklist` with `checklistId="onboarding:dm-first-session"`
- **When** the user activates the Dismiss button
- **Then** `dismissTip("onboarding:dm-first-session")` is called once and the checklist is no longer rendered once dismissed

#### Scenario: Restore dismissed checklist from profile

- **Given** `help.dismissedTips` contains `onboarding:dm-first-session`
- **When** the user resets dismissed tips on `/profile` (`resetDismissed()`)
- **Then** `onboarding:dm-first-session` is removed from `help.dismissedTips` and the checklist renders again on `/campaigns`

#### Scenario: Wait for preferences ready before rendering

- **Given** `useHelpHints()` reports `ready` as `false`
- **When** `OnboardingChecklist` renders
- **Then** nothing is rendered in the DOM until `ready` becomes `true`

### Requirement: DM First-Session Checklist renders on /campaigns with live auto-check

The system SHALL render the DM First-Session Checklist (`onboarding:dm-first-session`) on `/campaigns` for DMs and new users with no player-only memberships, covering Create/Copy Campaign, Invite Players or Link Party, Add/Link Encounter, Start Session, and Run Combat, auto-checking completed steps from live page data.

#### Scenario: DM First-Session Checklist auto-checks live progress

- **Given** a DM on `/campaigns` with one active campaign, one linked party, and one logged session
- **When** `/campaigns` finishes loading and the per-campaign session fetch resolves
- **Then** the DM First-Session Checklist marks Create/Copy Campaign, Invite Players or Link Party, and Start Session complete while leaving Add/Link Encounter and Run Combat actionable

#### Scenario: Pure player does not see DM checklist

- **Given** a user on `/campaigns` who has active or invited player campaigns and zero DM campaigns
- **When** `/campaigns` renders
- **Then** the DM First-Session Checklist is not rendered

### Requirement: Player Join & Play Checklist renders on /campaigns and /invitations

The system SHALL render the Player Join & Play Checklist (`onboarding:player-join-play`) on `/campaigns` (when the user has active or invited player memberships) and on `/invitations`, covering Create/Import Character, Accept Invite, Assign Character to Party on Members tab, and Join Live Session Chat, with shared dismissal across both pages.

#### Scenario: Player Join & Play Checklist on campaigns

- **Given** a player on `/campaigns` who owns one character, has an active player campaign, and has not yet assigned a character to that campaign's party
- **When** `/campaigns` finishes loading
- **Then** the Player Join & Play Checklist marks Create/Import Character and Accept Invite complete and renders Assign Character to Party and Join Live Session Chat as always-actionable links to `/campaigns/[id]`

#### Scenario: Player Join & Play Checklist on invitations

- **Given** a user on `/invitations` whose `help.dismissedTips` does not contain `onboarding:player-join-play`
- **When** `/invitations` finishes loading
- **Then** the Player Join & Play Checklist renders for every user with all steps unchecked and actionable (Create/Import Character links to `/characters`; later steps link to `/campaigns`), because no step completion is derivable from data loaded on `/invitations`

#### Scenario: Dismissal syncs across campaigns and invitations

- **Given** a player dismisses `onboarding:player-join-play` on `/invitations`
- **When** the player navigates to `/campaigns`
- **Then** the Player Join & Play Checklist does not render because `onboarding:player-join-play` is in `help.dismissedTips`

### Requirement: Non-blocking accessible checklist layout

The system SHALL render `OnboardingChecklist` inline in document flow without modal backdrops or focus traps, and provide keyboard-accessible controls that never obscure live session controls.

#### Scenario: Non-blocking accessible layout

- **Given** `OnboardingChecklist` is rendered on `/campaigns` or `/invitations`
- **When** the user navigates with Tab and inspects the DOM
- **Then** no `role="dialog"` or `aria-modal="true"` overlay is rendered, step links and the Dismiss button are reachable by keyboard, and existing page controls remain unobstructed

#### Scenario: Side-by-side on /campaigns

- **Given** both the DM and Player checklists render on `/campaigns`
- **When** the viewport is wide enough
- **Then** their pills sit on one row, wrapping onto the next row when space runs out

### Requirement: Checklists add zero extra network fetches

The system SHALL compute `OnboardingChecklist` step completion exclusively from data already fetched by `/campaigns` or `/invitations` without issuing additional network requests.

#### Scenario: Zero extra fetches on checklist render

- **Given** `fetch` is mocked for `/campaigns` or `/invitations`
- **When** the page renders with `OnboardingChecklist` enabled
- **Then** no extra API endpoints are requested beyond the page's existing data fetches
