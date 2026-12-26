# dice-pool-shared-state Specification

## Purpose

Provide shared, component-agnostic hooks for dice-pool selection state (`useDicePoolState`) and roll submission (`useRollSubmission`), so the chat-docked dice panel and `GlobalDiceFab` — and any future trigger UI — drive identical behavior from one implementation.

## Requirements

### Requirement: Shared dice-pool selection state usable by any trigger UI

The system SHALL provide `lib/dice/useDicePoolState.ts` exposing per-instance pool state, modifier, `poolTotal`, open/close state, `buildRoll()`, and `buildPercentileRoll()` for all trigger UIs. `buildRoll()` SHALL return `{formula, rolls, total, breakdown, modifier}`; `buildPercentileRoll()` SHALL delegate to `rollPercentile()` without reading pool or modifier, returning `{formula: "d%", rolls: [value], total: value, percentileFaces}`. Extra fields SHALL NOT alter the submission payload.

#### Scenario: Built rolls carry a per-die breakdown without changing the submission payload

- **Given** a staged pool of `2d20+1d6` with modifier `+3`
- **When** `buildRoll()` is called
- **Then** it returns `formula`, `rolls`, and `total` exactly as before
- **And** it also returns `breakdown` with 3 entries — two `{ sides: 20, value }` and one
  `{ sides: 6, value }` — whose `value`s sum with `modifier` (`3`) to equal `total`
- **And** it also returns `modifier: 3`
- **And** when this roll is submitted, the POST body to `/api/campaigns/[id]/rolls` contains
  only `{formula, rolls, total, visibility}` — no `breakdown` or `modifier` field

#### Scenario: Built percentile rolls carry the two physical d10 faces

- **Given** any staged pool contents and any modifier
- **When** `buildPercentileRoll()` is called
- **Then** it returns `{ formula: "d%", rolls: [value], total: value }` with `value` in
  1..100 as before
- **And** it also returns `percentileFaces: [tensFace, onesFace]`, each in 1..10, which
  decode (tens `% 10` * 10 + ones `% 10`, with `0` → `100`) to `value`
- **And** no HTTP request is issued and the staged pool and modifier are unchanged

#### Scenario: Both consumers observe identical pool-selection behavior

- **Given** the chat-docked dice panel and `GlobalDiceFab`'s modal both use
  `useDicePoolState`
- **When** a die is added, removed, or the modifier is edited in either surface's own
  instance of the hook
- **Then** the staged counts, clamping to `MAX_PER_DIE`, modifier clamping to
  `MAX_MODIFIER`, and `poolTotal` computation behave identically in both surfaces, because
  both call the same shared implementation

#### Scenario: Pool state is local to each mounted instance

- **Given** the chat-docked panel and `GlobalDiceFab`'s modal are both mounted on the same
  page
- **When** the user stages dice in one surface
- **Then** the other surface's staged pool is unaffected (each call to
  `useDicePoolState` owns its own independent React state, matching today's behavior where
  the two pools are already independent, just no longer independently implemented)

#### Scenario: buildRoll produces no network request

- **Given** a non-empty staged pool
- **When** `buildRoll()` is called
- **Then** it returns `{formula, rolls, total}` computed purely client-side via
  `rollDicePool`, with no HTTP request issued

#### Scenario: buildPercentileRoll produces a decoded percentile result independent of the pool

- **Given** any staged pool contents and any modifier value
- **When** `buildPercentileRoll()` is called
- **Then** it returns `{ formula: "d%", rolls: [value], total: value }` with a single integer `value` in 1..100 equal to `total`, computed client-side via `rollPercentile()`, with no HTTP request issued and no change to the staged pool or modifier

### Requirement: Shared roll-submission capability callable independent of any mounted component

The system SHALL provide `lib/dice/useRollSubmission.ts` exposing `useRollSubmission(campaignId)`, which returns `submitRoll(formula, rolls, total, visibility)`. `submitRoll` SHALL POST to `/api/campaigns/[id]/rolls` (with `campaignId` URL-encoded) and resolve to `'success'` (HTTP 201), `'conflict'` (HTTP 409), or `'error'` (any other status or thrown error), callable directly without requiring any other component to be mounted.

#### Scenario: Submission succeeds identically regardless of caller

- **Given** a valid `campaignId`, `formula`, `rolls`, `total`, and `visibility`
- **When** `submitRoll` is called from the chat-docked dice panel or from `GlobalDiceFab`
- **Then** both callers receive the same `'success'` | `'conflict'` | `'error'` outcome for
  the same server response, using one shared implementation of the request/response
  mapping

#### Scenario: Submission works with no other component mounted

- **Given** `CampaignChat` is not mounted anywhere in the current page (e.g. the chat
  drawer's parent has unmounted, or the user is on a route where chat never renders)
- **When** `GlobalDiceFab` calls `submitRoll` directly for an active session
- **Then** the POST is made and resolves normally — no other component's presence is
  required for the call to succeed

#### Scenario: Conflict and error outcomes are reported without throwing

- **Given** the server responds with 409 or a 5xx status, or the network request throws
- **When** `submitRoll` resolves
- **Then** it resolves to `'conflict'` or `'error'` respectively rather than throwing, so
  callers can render inline error state without a try/catch at the call site
