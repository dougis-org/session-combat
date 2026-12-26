# session-controls Specification

## Purpose

Defines the DM-only Start/End/Force-end session control in the campaign layout header and the shared `useActiveSessionId` / `useActiveSessionIdCore` hooks that keep `SessionControl` and `CampaignChat` synchronized with campaign session state via SSE without polling or redundant connections.

## Requirements

### Requirement: DM can start an active session from the campaign layout header

The system SHALL render a "Start Session" control in `CampaignLayout`'s header, visible on every campaign tab, that an active DM member can use to call `POST /api/campaigns/[id]/sessions/active` and, on success, update `activeSessionId` without a page reload.

#### Scenario: DM starts a session

- **Given** the current user is an active DM member of the campaign and `activeSessionId` is `null`
- **When** the DM clicks "Start Session" in the campaign layout header
- **Then** the client calls `POST /api/campaigns/[id]/sessions/active`, and on a 201 response the control switches to "End Session" state without a page reload

#### Scenario: Start Session request fails unexpectedly

- **Given** the current user is an active DM member and `activeSessionId` is `null`
- **When** the DM clicks "Start Session" and the request returns a non-2xx, non-409 status (e.g. 500)
- **Then** the control remains in "Start Session" state and an inline error message is shown near the control

### Requirement: DM can end an active session from the campaign layout header

The system SHALL render an "End Session" control in `CampaignLayout`'s header, visible on every campaign tab, that an active DM member can use to call `DELETE /api/campaigns/[id]/sessions/active` and, on success, clear `activeSessionId` without a page reload.

#### Scenario: DM ends a session

- **Given** the current user is an active DM member of the campaign and `activeSessionId` is a non-null session id
- **When** the DM clicks "End Session" in the campaign layout header
- **Then** the client calls `DELETE /api/campaigns/[id]/sessions/active`, and on a 200 response the control switches to "Start Session" state without a page reload

#### Scenario: End Session request fails unexpectedly

- **Given** the current user is an active DM member and `activeSessionId` is a non-null session id
- **When** the DM clicks "End Session" and the request returns a non-2xx, non-404 status (e.g. 500)
- **Then** the control remains in "End Session" state and an inline error message is shown near the control

### Requirement: Non-DM members do not see the session control

The system SHALL NOT render the Start/End Session control for a campaign member whose role is not an active DM, matching the existing server-side DM-only gate on `sessions/active`.

#### Scenario: Non-DM member does not see the control

- **Given** the current user is a campaign member with role `player` (or an inactive/removed `dm` membership)
- **When** the campaign layout renders any tab
- **Then** no Start/End Session control is rendered anywhere in the header

### Requirement: Session control state stays reactive across tabs, devices, and server instances

The system SHALL keep the Start/End Session control's displayed state synchronized with `activeSessionId` as delivered by the existing `session` server-sent event, without introducing polling.

#### Scenario: Control updates reactively on session SSE event

- **Given** the DM has the campaign layout open in this browser tab with `activeSessionId` set to `null`
- **When** a `session` stream event arrives (e.g. because the DM started the session from another tab, another device, or another server instance) carrying a non-null `activeSessionId`
- **Then** the control updates from "Start Session" to "End Session" state via `useActiveSessionId`, with no additional fetch or polling request issued by the control itself

#### Scenario: Control state matches CampaignChat session state

- **Given** any sequence of Start Session, End Session, or incoming `session` SSE events
- **When** the resulting `activeSessionId` value is observed at any point in time
- **Then** `SessionControl`'s displayed state and `CampaignChat`'s active-session state both reflect that same `activeSessionId` value and never disagree

### Requirement: Concurrent session start/end races are reconciled without a user-facing error

The system SHALL treat a 409 response from `POST .../sessions/active` and a 404 response from `DELETE .../sessions/active` as benign reconciliation signals (another DM tab/device already changed the state), and SHALL update the control to reflect the true state instead of showing an error.

#### Scenario: Race with another DM tab is reconciled silently

- **Given** the DM clicks "Start Session" in this tab at the same moment another of their tabs already started a session
- **When** the `POST` request returns 409 ("A session is already active")
- **Then** the client re-fetches the campaign's current `activeSessionId` and updates the control to "End Session" state, with no error message shown to the DM

#### Scenario: End Session race is reconciled silently

- **Given** the DM clicks "End Session" in this tab at the same moment another of their tabs already ended the session
- **When** the `DELETE` request returns 404 ("No active session")
- **Then** the client updates the control to "Start Session" state (`activeSessionId` set to `null`), with no error message shown to the DM

### Requirement: DM can recover from a stale/stuck active session

The system SHALL provide a distinct, clearly-labeled "force reset" action, visible only while a session is showing as active, that calls `DELETE .../sessions/active?force=true` to clear a stuck `activeSessionId` (e.g. after the DM's browser or process crashed mid-session) without requiring the normal End Session precondition.

#### Scenario: DM force-resets a stale session

- **Given** `activeSessionId` is non-null (a session appears active) and the DM believes no session is actually in progress
- **When** the DM clicks the force reset action
- **Then** the client calls `DELETE /api/campaigns/[id]/sessions/active?force=true`, and on success the control switches to "Start Session" state

### Requirement: Shared active-session-tracking logic is the sole source of active-session state for both `SessionControl` and `CampaignChat`

The system SHALL provide `lib/hooks/useActiveSessionId.ts` exporting a non-subscribing `useActiveSessionIdCore(campaignId)` (initial fetch, state, setter, and `handleStreamEvent`) and a self-subscribing `useActiveSessionId(campaignId)` wrapper. `SessionControl` SHALL use `useActiveSessionId`; `CampaignChat` SHALL use `useActiveSessionIdCore` fed by its existing `useCampaignStream` subscription and SHALL NOT open a second subscription or receive active-session props through `CampaignLayout`.

#### Scenario: An already-active session is visible without a prior stream event

- **Given** a campaign's `activeSessionId` is already set to "session-123" before any client subscribes
- **When** `SessionControl` mounts and calls `useActiveSessionId(campaignId)`, or `CampaignChat` mounts and calls `useActiveSessionIdCore(campaignId)`
- **Then** the resolved `activeSessionId` is "session-123" from the initial fetch, without requiring a `session` stream event to arrive first

#### Scenario: A stream event updates both components independently and consistently

- **Given** `SessionControl` (via the self-subscribing wrapper) and `CampaignChat` (via the core, fed by its own existing subscription) are both mounted for the same campaign, and `activeSessionId` is currently `null` in both
- **When** a `session` stream event arrives with `data.activeSessionId = "session-456"` on each component's respective subscription
- **Then** both `SessionControl`'s and `CampaignChat`'s `activeSessionId` update to "session-456" independently, without either component reading the other's state, sharing a subscription, or `CampaignLayout` mediating the update

#### Scenario: An optimistic update is not reverted by a stale in-flight fetch

- **Given** `useActiveSessionIdCore(campaignId)` (or the wrapper) has an initial fetch in flight for a campaign whose `activeSessionId` was `null` when the fetch started
- **When** `setActiveSessionId("session-789")` is called (e.g. by `SessionControl` after a successful session-start POST) before the in-flight fetch resolves, and the fetch subsequently resolves with the stale value `null`
- **Then** `activeSessionId` remains "session-789"; the stale fetch result is discarded

#### Scenario: A duplicate confirming stream event does not revert an optimistic update

- **Given** `setActiveSessionId("session-789")` was just called optimistically
- **When** `handleStreamEvent` is subsequently called with a `session` event confirming `data.activeSessionId = "session-789"` (the same value)
- **Then** `activeSessionId` remains "session-789" with no flicker or error

#### Scenario: Hook state resets when campaignId changes

- **Given** `useActiveSessionIdCore("campaign-a")` (or the wrapper) has resolved `activeSessionId` to "session-a1"
- **When** the consuming component re-renders with a different `campaignId`, "campaign-b"
- **Then** `activeSessionId` resets to `undefined` (not yet loaded) and a fresh fetch begins for "campaign-b", with no leakage of "session-a1"

#### Scenario: A fetch failure falls back to "no active session" rather than staying stuck

- **Given** `useActiveSessionIdCore(campaignId)`'s initial fetch fails (non-ok HTTP status, a malformed response body, or a network exception) and no stream event or optimistic set has occurred
- **When** the failure is handled
- **Then** `activeSessionId` resolves to `null` (not left at `undefined` indefinitely), so `SessionControl` (gated on `activeSessionId === undefined`) does not permanently disappear after a single transient failure

### Requirement: SessionControl State Management

The system SHALL manage `SessionControl`'s active-session state entirely via the self-subscribing `useActiveSessionId(campaignId)` wrapper. `SessionControl` SHALL NOT accept an `initialSessionId` (or any other active-session) prop; it SHALL accept only `campaignId`, and SHALL render nothing while `activeSessionId` is `undefined`.

#### Scenario: Component initialization with no props beyond campaignId

- **Given** `SessionControl` is rendered with only `{ campaignId }`
- **When** the component mounts
- **Then** it calls `useActiveSessionId(campaignId)` internally and renders nothing until it resolves an initial `activeSessionId` value, then renders "Start Session" or "End Session" per that value

#### Scenario: Start/end/force-end actions use the hook's setter

- **Given** `SessionControl` has resolved `activeSessionId` via `useActiveSessionId`
- **When** the DM successfully starts, ends, or force-ends a session
- **Then** the component calls `useActiveSessionId`'s `setActiveSessionId` with the resulting value

### Requirement: Session control SSE connection efficiency

The system SHALL maintain at most two `useCampaignStream` subscriptions on a campaign page with one `SessionControl` and one `CampaignChat` mounted, with no polling.

#### Scenario: No new SSE connections or polling introduced

- **Given** a campaign page with one `SessionControl` and one `CampaignChat` mounted
- **When** `SessionControl` uses `useActiveSessionId` and `CampaignChat` uses `useActiveSessionIdCore` fed by its existing `useChatFeed` stream
- **Then** the total number of SSE subscriptions remains exactly two and no polling is introduced

### Requirement: Session control recovery after SSE disconnect

The system SHALL recover `SessionControl`'s displayed state after a temporary SSE disconnection once the stream reconnects or the page refreshes.

#### Scenario: Recovery behavior

- **Given** a temporarily dropped SSE connection
- **When** `useCampaignStream` reconnects and receives the latest `session` event (or the user manually refreshes)
- **Then** `<SessionControl>` recovers the correct active-session state
