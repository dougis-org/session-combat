# flyio-port-binding Specification

## Purpose

Define the expected redirect behavior for external `session-combat.fly.dev` probes and healthy responses on the canonical `dnd.dougis.com` domain.

## Requirements

### Requirement: Fly Doctor alert is acknowledged as false positive

The system SHALL permanently redirect `session-combat.fly.dev` traffic to `https://dnd.dougis.com` (HTTP 308) while serving `GET /api/health` with HTTP 200 on the canonical domain `dnd.dougis.com`.

#### Scenario: External probe via fly.dev hostname

- **Given** the permanent redirect in `next.config.js` from host `session-combat.fly.dev` to `https://dnd.dougis.com/:path*`
- **When** any client (including Fly Doctor) sends `GET https://session-combat.fly.dev/api/health`
- **Then** the response is HTTP 308 with `location: https://dnd.dougis.com/api/health`

#### Scenario: App is healthy on canonical domain

- **Given** the app is running
- **When** `GET https://dnd.dougis.com/api/health` is requested
- **Then** the response is HTTP 200 with body `{"ok":true}`

### Requirement: Canonical domain traffic unaffected by fly.dev redirect

The system SHALL continue serving normal user traffic on `dnd.dougis.com` without interruption from external `session-combat.fly.dev` redirect probes.

#### Scenario: App continues serving real user traffic despite Fly Doctor alert

- **Given** the `session-combat.fly.dev` redirect returns HTTP 308 to external fly.dev probes
- **When** a real user visits `dnd.dougis.com`
- **Then** the app responds normally with no impact on user-facing traffic routing
