# session-logs-refactor Specification

## Purpose

Defines how the session logs page loads campaign and linked-party context via `useCampaignContext` and aggregates members across all linked parties for NPC event suggestions.

## Requirements

### Requirement: Session logs page uses all linked parties for NPC event suggestions

The system SHALL use all parties linked to the campaign (not just the first) when auto-populating NPC join/leave events in the session log editor.

#### Scenario: Campaign with single party — behaviour unchanged

- **Given** one `Party` linked to campaign "camp-1" with two active members
- **When** the user opens the session log editor for a new session
- **Then** NPC join events are suggested for both members

#### Scenario: Campaign with multiple parties — all members included

- **Given** two parties linked to campaign "camp-1": Party A with members Alice and Bob, Party B with member Carol
- **When** the user opens the session log editor for a new session
- **Then** NPC join events are suggested for Alice, Bob, and Carol

#### Scenario: No linked party — informational message unchanged

- **Given** no party linked to campaign "camp-1"
- **When** the session log editor is opened
- **Then** the "No linked party found for this campaign" message is displayed

### Requirement: Session logs page data fetching uses `useCampaignContext`

The system SHALL fetch campaign and linked party data in `app/campaigns/[id]/sessions/page.tsx` via `useCampaignContext(campaignId)`.

#### Scenario: Page renders session list and editor for single-party campaign

- **Given** a campaign with one linked party
- **When** the sessions page renders
- **Then** all session log UI elements (session list, editor, delete, edit) operate using the `useCampaignContext` data

#### Scenario: `buildNpcEventsFromMemberChanges` called with merged members

- **Given** two parties linked to the campaign, each with two members
- **When** the session log editor initialises for a new session
- **Then** `buildNpcEventsFromMemberChanges` is called with `context.allMembers` (4 members total), not a single party's members
