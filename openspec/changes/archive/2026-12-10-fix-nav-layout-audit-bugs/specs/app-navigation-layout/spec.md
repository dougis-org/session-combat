## Purpose

Defines single-instance global chrome, the active-campaign resume banner, spells discoverability, and campaign card quick links so users follow clean navigation paths without duplicated or broken UI.

## ADDED Requirements

### Requirement: ADDED Single NavBar on profile

The system SHALL render exactly one `NavBar` on `/profile`, supplied by the root layout, with the page content scrolling normally.

#### Scenario: Profile renders no page-local NavBar

- **Given** an authenticated user opens `/profile`
- **When** the page renders
- **Then** the page component itself renders no `NavBar` and its wrapper has no `h-screen` class

### Requirement: ADDED Single SessionControl on sessions page

The system SHALL render `SessionControl` only in the campaign layout header on `/campaigns/[id]/sessions`.

#### Scenario: Sessions page renders no SessionControl

- **Given** a DM views `/campaigns/[id]/sessions` for a campaign without an active session
- **When** the page renders
- **Then** the page component renders no `SessionControl`

### Requirement: ADDED Active campaign banner resumes combat

The system SHALL parse the array response of `GET /api/campaigns`, keep campaigns with `status` `active` where the user's `memberStatus` is `active`, list DM campaigns first, and link to `/campaigns/[id]/combat`.

#### Scenario: Banner renders for an active DM campaign

- **Given** `GET /api/campaigns` returns `[{id:"c1",name:"Alpha",status:"active",memberRole:"dm",memberStatus:"active"}]`
- **When** the banner mounts
- **Then** it shows "Alpha" with a link to `/campaigns/c1/combat`

#### Scenario: Inactive and invited campaigns are excluded

- **Given** the response contains an archived campaign and a campaign with `memberStatus` `invited`
- **When** the banner mounts
- **Then** the banner renders nothing

#### Scenario: DM campaigns are preferred

- **Given** an active player campaign and an active DM campaign
- **When** the modal list is shown
- **Then** the DM campaign appears first

### Requirement: ADDED Spells discoverable from global navigation

The system SHALL include a `Spells` link to `/spells` in `NavBar`, and SHALL give the concentration `C` pill on `/spells` a `title` tooltip.

#### Scenario: NavBar links to spells

- **Given** `NavBar` renders
- **When** its links are inspected
- **Then** a link named "Spells" has `href` `/spells`

#### Scenario: Concentration pill has tooltip

- **Given** a concentration spell is listed on `/spells`
- **When** the page renders
- **Then** the `C` pill has `title` "Concentration"

### Requirement: ADDED Guide quick link on active DM campaign cards

The system SHALL show a `Guide` link to `/campaigns/[id]/guide` on active DM campaign cards on `/campaigns`.

#### Scenario: Guide link on DM card

- **Given** the user is DM of an active campaign `c1`
- **When** `/campaigns` renders
- **Then** the card contains a "Guide" link to `/campaigns/c1/guide`

