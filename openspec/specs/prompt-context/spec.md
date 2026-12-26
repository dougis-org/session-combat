# prompt-context Specification

## Purpose

Define how a campaign's recent session logs are loaded into `CampaignContext` and added to the prompts that the Prompt Builder generates.

## Requirements

### Requirement: Session context in CampaignContext

The system SHALL include `recentSessions?: SessionLog[]` as an optional field on `CampaignContext`, populated with up to 3 recent session logs for the campaign. A failed sessions fetch SHALL NOT fail the context load.

#### Scenario: Sessions exist for campaign

- **Given** a campaign with 5 session logs stored in the database
- **When** `fetchCampaignContext(campaignId)` is called
- **Then** the returned `CampaignContext` includes a `recentSessions` array containing the 3 most recent sessions (descending by `sessionNumber`)

#### Scenario: Campaign has no session logs

- **Given** a campaign with zero session logs
- **When** `fetchCampaignContext(campaignId)` is called
- **Then** the returned `CampaignContext` includes `recentSessions` as an empty array

#### Scenario: Sessions endpoint returns an error

- **Given** the sessions API returns a 500 response
- **When** `fetchCampaignContext(campaignId)` is called
- **Then** the function resolves successfully with `recentSessions: []` and does not throw
- **And** the error is logged to the console

#### Scenario: Sessions endpoint unavailable

- **Given** the sessions API returns a network error or 5xx
- **When** `fetchCampaignContext` runs
- **Then** the Prompt Builder page loads successfully with an empty session block
- **And** no error banner is shown to the DM for the sessions failure specifically

### Requirement: `fetchCampaignContext` fetches recent sessions in parallel

The system SHALL fetch `GET /api/campaigns/[id]/sessions?limit=3` in the same `Promise.all` as the campaign, parties, characters, and shared-character fetches.

#### Scenario: All endpoints succeed

- **Given** all of the context endpoints return 200
- **When** `fetchCampaignContext(campaignId)` is called
- **Then** the returned context includes `campaign`, `chapter`, `parties`, `allMembers`, `characters`, and `recentSessions`

#### Scenario: Sessions endpoint called with correct limit

- **Given** `fetchCampaignContext` is invoked for campaign `"abc123"`
- **When** the sessions fetch fires
- **Then** the URL called is `/api/campaigns/abc123/sessions?limit=3`

#### Scenario: Sessions fetch runs in parallel

- **Given** `fetchCampaignContext` is invoked
- **When** it starts loading
- **Then** the sessions request is initiated together with the campaign, parties, characters, and shared-character requests, before any of them resolves

#### Scenario: Sessions fetch is limited to campaigns the caller can access

- **Given** an authenticated user who is not an active member of the campaign
- **When** `GET /api/campaigns/[id]/sessions?limit=3` is called
- **Then** the endpoint returns 404 and no session logs

### Requirement: Recent sessions block in generated prompts

The system SHALL append a "Recent sessions:" block to the system prompt produced by `buildSystemPrompt()` when `recentSessions` is non-empty.

#### Scenario: One or more sessions present

- **Given** a `CampaignContext` with `recentSessions` containing at least one entry
- **When** `buildSystemPrompt(context)` is called
- **Then** the returned string contains a "Recent sessions:" heading followed by one line per session in the format `- Session {N} ({date}): {title or "Untitled Session"}`

#### Scenario: Session with milestone

- **Given** a `CampaignContext` with a session where `milestone: true` and `newLevel: 11`
- **When** `buildSystemPrompt(context)` is called
- **Then** the session line includes the suffix ` — party reached Level 11.`

#### Scenario: Session with milestone but no newLevel

- **Given** a `CampaignContext` with a session where `milestone: true` and `newLevel` is absent
- **When** `buildSystemPrompt(context)` is called
- **Then** the session line includes the suffix ` — milestone reached.`

#### Scenario: Session with no title

- **Given** a session with no `title` field set
- **When** `buildSystemPrompt(context)` is called
- **Then** the session line uses `"Untitled Session"` in place of a title

#### Scenario: No sessions present

- **Given** a `CampaignContext` with `recentSessions: []` or `recentSessions` undefined
- **When** `buildSystemPrompt(context)` is called
- **Then** the returned string does not contain the text "Recent sessions:"

### Requirement: Prompt Builder loading label reflects sessions fetch

The system SHALL display `"Loading campaign and session history..."` as the loading label while `useCampaignContext` is resolving.

#### Scenario: Prompt Builder page is loading

- **Given** the Prompt Builder page for a campaign is opened
- **When** `useCampaignContext` has not yet resolved
- **Then** the `LoadingState` component renders with label `"Loading campaign and session history..."`
