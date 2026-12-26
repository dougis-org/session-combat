# flyio-health-check Specification

## Purpose

Configure Fly.io HTTP health checks against `GET /api/health` in `fly.toml` so machine health is accurately monitored without redirect interference.

## Requirements

### Requirement: fly.io performs HTTP health check on `/api/health`

The system SHALL configure an explicit HTTP health check in `fly.toml` that probes `GET /api/health` every 15 seconds with a 5-second timeout and 30-second grace period.

#### Scenario: Health check passes after startup

- **Given** `fly.toml` defines `[[http_service.checks]]` with `path = "/api/health"`, `interval = "15s"`, `timeout = "5s"`, `grace_period = "30s"`, and `method = "GET"`
- **When** the container has started and `next start` is serving requests
- **Then** `GET /api/health` returns HTTP 200 with body `{"ok":true}` and Fly.io reports the check as passing

#### Scenario: Health check detects an unresponsive app

- **Given** the app process has stopped while the container is still running
- **When** Fly.io probes `GET /api/health` and receives no response within 5 seconds
- **Then** Fly.io marks the machine as unhealthy and triggers a restart

### Requirement: Fly.io health status visibility

The system SHALL expose machine health status through the Fly.io HTTP health check so operators can verify health without inspecting logs.

#### Scenario: Health status visible in fly.io dashboard

- **Given** the application is deployed with `[[http_service.checks]]` configured in `fly.toml`
- **When** an operator views the Fly.io dashboard or runs `flyctl status --app session-combat`
- **Then** the machine health status is shown as running/healthy without needing to inspect logs

### Requirement: Fly.io internal health probe bypasses host redirect

The system SHALL respond to internal Fly.io health probes on `GET /api/health` with HTTP 200 without triggering the `session-combat.fly.dev` host redirect.

#### Scenario: Health check does not redirect

- **Given** Fly.io's internal health probe connects via the machine's internal IP rather than `Host: session-combat.fly.dev`
- **When** Fly.io probes `GET /api/health` on the machine's internal IP
- **Then** the response is HTTP 200 with no redirect interception
