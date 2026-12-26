# ad-hoc-combat Specification

## Purpose

Defines the dismissible in-progress campaign banner rendered on the ad hoc combat setup screen when the user has active campaigns.

## Requirements

### Requirement: Show in-progress campaign banner

The system SHALL show a dismissible banner on the ad hoc combat setup screen if the current user has at least one active campaign.

#### Scenario: One active campaign

- **Given** the user navigates to the ad hoc combat setup screen (`/combat`)
- **And** the user has exactly one campaign with `status === 'active'`
- **And** the user has not dismissed the banner in the current session
- **When** the page renders
- **Then** a banner is displayed indicating the active campaign
- **And** the banner contains a link to `/campaigns/[id]/combat`
- **And** the banner contains a dismiss button

#### Scenario: Multiple active campaigns

- **Given** the user navigates to the ad hoc combat setup screen (`/combat`)
- **And** the user has multiple campaigns with `status === 'active'`
- **And** the user has not dismissed the banner in the current session
- **When** the page renders
- **Then** a banner is displayed indicating there are in-progress campaigns
- **When** the user clicks the banner link
- **Then** a modal opens showing the list of active campaigns, each linking to its respective combat page

#### Scenario: Banner dismissal

- **Given** the banner is displayed
- **When** the user clicks the dismiss button
- **Then** the banner disappears
- **And** a session storage flag `dismissed-campaign-banner` is set to true
- **And** upon reloading the page within the same session, the banner does not reappear

### Requirement: Performance

The in-progress campaign banner SHALL silently fail to render when `/api/campaigns` fails or times out so ad hoc combat setup rendering is not blocked.

#### Scenario: Fetch failure handling

- **Given** the user navigates to `/combat`
- **When** the `/api/campaigns` fetch fails or times out
- **Then** the banner silently fails to render
- **And** the ad hoc combat setup rendering is not blocked or disrupted
