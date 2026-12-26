# dice-session-bridge Specification

## Purpose

Provide a typed, session-scoped in-memory presence channel (`lib/dice/diceSessionBridge.ts`) that lets `CampaignChat` announce an active `{campaignId, sessionId}` and the global dice fab observe it, so a roll can be sent to session chat without the fab depending on any mounted chat component.

## Requirements

### Requirement: Typed, scoped presence channel from CampaignChat to the global dice fab

The system SHALL provide a `lib/dice/diceSessionBridge.ts` module exposing `announcePresence({campaignId, sessionId})`, `clearPresence()`, and `onPresenceChange(callback)`, where the callback receives either `{campaignId, sessionId}` or `null`.

#### Scenario: Announcing presence notifies current subscribers

- **Given** a subscriber has registered via `onPresenceChange`
- **When** `announcePresence({campaignId: "c1", sessionId: "s1"})` is called
- **Then** the subscriber's callback is invoked with `{campaignId: "c1", sessionId: "s1"}`

#### Scenario: Clearing presence notifies current subscribers with null

- **Given** presence is currently `{campaignId: "c1", sessionId: "s1"}` and a subscriber is registered
- **When** `clearPresence()` is called
- **Then** the subscriber's callback is invoked with `null`

#### Scenario: A newly-registered subscriber immediately receives the current presence value

- **Given** presence is currently `{campaignId: "c1", sessionId: "s1"}`
- **When** a new subscriber registers via `onPresenceChange`
- **Then** it is immediately invoked once with `{campaignId: "c1", sessionId: "s1"}` (not left waiting for the next change)

#### Scenario: Unsubscribing stops further notifications

- **Given** a subscriber registered via `onPresenceChange` and later called the returned unsubscribe function
- **When** `announcePresence` or `clearPresence` is called afterward
- **Then** that subscriber's callback is not invoked again

### Requirement: CampaignChat announces and clears presence in lockstep with its own active-session lifecycle

The system SHALL cause `CampaignChat` to call `announcePresence({campaignId, sessionId: activeSessionId})` whenever it has a non-null `activeSessionId`, and to call `clearPresence()` when it unmounts or when `activeSessionId` transitions to null.

#### Scenario: Mounting with an active session announces presence

- **Given** `CampaignChat` mounts with `campaignId="c1"` and `activeSessionId="s1"`
- **When** the component finishes its initial render effects
- **Then** `announcePresence({campaignId: "c1", sessionId: "s1"})` has been called

#### Scenario: Session ending clears presence

- **Given** `CampaignChat` is mounted with presence announced for `{campaignId: "c1", sessionId: "s1"}`
- **When** `activeSessionId` transitions to `null` (session ends)
- **Then** `clearPresence()` is called

#### Scenario: Unmounting clears presence

- **Given** `CampaignChat` is mounted with presence announced for `{campaignId: "c1", sessionId: "s1"}`
- **When** the component unmounts (e.g. user navigates away from the campaign page)
- **Then** `clearPresence()` is called

#### Scenario: Mounting with no active session never announces presence

- **Given** `CampaignChat` mounts with `activeSessionId={null}`
- **When** the component finishes its initial render effects
- **Then** `announcePresence` is never called

### Requirement: Performance of dice session bridge notifications

The system SHALL invoke registered presence subscribers synchronously in O(subscribers) time with no network I/O or artificial delay.

#### Scenario: Bridge notification is synchronous and O(subscribers)

- **Given** N subscribers are registered via `onPresenceChange`
- **When** `announcePresence` or `clearPresence` is called
- **Then** exactly those N subscribers are invoked synchronously, with no network I/O or artificial delay introduced by the bridge itself

### Requirement: Security of dice session bridge

The system SHALL validate announced presence payloads as bounded non-empty strings before storing or broadcasting them, and the bridge SHALL carry no authorization authority of its own (authorization remains on `POST /api/campaigns/[id]/rolls`).

#### Scenario: Malformed presence payload is rejected

- **Given** a subscriber is registered via `onPresenceChange`
- **When** `announcePresence` is called with an empty `campaignId` or `sessionId`
- **Then** the malformed presence is ignored and the subscriber is not notified

### Requirement: Reliability of dice session bridge teardown

The system SHALL expose `resetDiceSessionBridge()` so test teardown clears all stored presence state and registered listeners without leaking between test cases.

#### Scenario: Bridge state does not leak between test cases

- **Given** a test-only `resetDiceSessionBridge()` export is called in test teardown
- **When** the next test registers subscribers and calls `announcePresence`
- **Then** no listener or presence value from a prior test is observed
