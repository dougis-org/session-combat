# session-event Specification

## Purpose

Defines the `session` event discriminant in `CampaignStreamEvent` and its emission by the active-session API endpoints when a DM starts or ends a campaign session.

## Requirements

### Requirement: `session` event type in `CampaignStreamEvent`

The system SHALL include a `session` discriminant in `CampaignStreamEvent` with shape `{ type: "session"; campaignId: string; data: { activeSessionId: string | null } }`.

#### Scenario: Session event shape is valid when session starts

- **Given** a DM starts a campaign session via `POST /api/campaigns/[id]/sessions/active`
- **When** the API emits a `session` stream event
- **Then** the event has `type === "session"`, `campaignId` equal to the campaign's ID, and `data.activeSessionId` equal to the newly created session's UUID

#### Scenario: Session event shape is valid when session ends

- **Given** a DM ends a campaign session via `DELETE /api/campaigns/[id]/sessions/active`
- **When** the API emits a `session` stream event
- **Then** the event has `type === "session"`, `campaignId` equal to the campaign's ID, and `data.activeSessionId === null`

### Requirement: `session` event emitted on session start

The system SHALL emit a `session` event to all connected subscribers after successfully starting a campaign session.

#### Scenario: `session` event reaches all active subscribers on start

- **Given** two clients (DM + player) are subscribed to the campaign SSE stream
- **When** the DM calls `POST /api/campaigns/[id]/sessions/active` and it returns 201
- **Then** both clients receive a `session` event with `data.activeSessionId` set to the new session ID

#### Scenario: No `session` event emitted when session start fails

- **Given** a session is already active for the campaign
- **When** the DM calls `POST /api/campaigns/[id]/sessions/active`
- **Then** the API returns 409 and no `session` stream event is emitted

### Requirement: `session` event emitted on session end

The system SHALL emit a `session` event to all connected subscribers after successfully ending a campaign session.

#### Scenario: `session` event reaches all active subscribers on end

- **Given** a session is active and clients are subscribed to the campaign SSE stream
- **When** the DM calls `DELETE /api/campaigns/[id]/sessions/active` and it returns 200
- **Then** all connected clients receive a `session` event with `data.activeSessionId === null`

### Requirement: Session event handling preserves existing stream event types

The system SHALL handle `session` stream events without interfering with `message`, `roll`, or other existing `CampaignStreamEvent` types.

#### Scenario: Existing event types are unaffected

- **Given** clients are subscribed to the campaign SSE stream
- **When** `message` and `roll` events are emitted
- **Then** existing handling continues to work correctly; the `session` branch in stream handlers does not interfere
