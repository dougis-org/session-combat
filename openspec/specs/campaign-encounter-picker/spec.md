# campaign-encounter-picker Specification

## Purpose

Defines how the combat setup view scopes its encounter picker to a campaign's linked encounters when a campaign context is present, including its empty state and error handling.

## Requirements

### Requirement: Empty state for campaign combat setup without linked encounters

The system SHALL display an actionable empty state with a link to manage encounters when a campaign combat setup is initialized and no encounters are linked to the campaign.

#### Scenario: Campaign has zero linked encounters
- **Given** a campaign exists with zero linked encounters
- **When** the user navigates to the combat setup page for that campaign
- **Then** the "From Library" panel displays a message indicating no encounters are linked
- **And** the panel displays a link pointing to the campaign's encounters management page
- **And** the standard encounter dropdown is hidden

### Requirement: Scope combat setup encounters to campaign

The system SHALL scope the encounters fetched and displayed in the combat setup view to only those linked to the current campaign, if a campaign context is provided.

#### Scenario: Starting combat from a campaign
- **Given** a user has multiple encounters across different campaigns
- **When** they load the combat setup view with a `campaignId` provided
- **Then** `useCombat` fetches `/api/campaigns/${campaignId}/encounters`
- **And** the "From Library" dropdown only lists the encounters linked to that campaign

#### Scenario: Starting ad-hoc combat (no campaign)
- **Given** a user has multiple encounters across different campaigns
- **When** they load the global ad-hoc combat setup view without a `campaignId`
- **Then** `useCombat` fetches `/api/encounters`
- **And** the "From Library" dropdown lists all encounters owned by the user

### Requirement: Performance

The system SHALL fetch encounters in a single API call to the appropriate encounters endpoint when `useCombat` initializes.

#### Scenario: API Fetch behavior

- **Given** the component is mounting
- **When** `useCombat` initializes
- **Then** it makes exactly one fetch call to the appropriate encounters API endpoint

### Requirement: Operability

The system SHALL render `CombatSetupView` without crashing and display an appropriate fallback or error state when the encounters API returns an error or null.

#### Scenario: Missing encounter data grace

- **Given** the API returns an unexpected error or null for encounters
- **When** the `CombatSetupView` renders
- **Then** the application does not crash
- **And** an appropriate fallback or error state is shown
