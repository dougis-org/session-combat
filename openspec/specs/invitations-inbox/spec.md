# invitations-inbox Specification

## Purpose

Provide the `/invitations` inbox page, NavBar pending-invitation count badge, and reusable `Toast` notifications so authenticated players can view, accept, and decline campaign invitations with non-blocking NavBar rendering and clear error handling.

## Requirements

### Requirement: `Toast` component — success/error feedback

The system SHALL provide a reusable `useToast()` hook and `<Toast>` renderer in `lib/components/Toast.tsx` that displays a temporary message at a fixed bottom-right position and auto-dismisses after 3 seconds.

#### Scenario: Toast renders on showToast call

- **Given** a component has called `useToast()` and mounted `<Toast />`
- **When** `showToast("Joined campaign!", "success")` is called
- **Then** a visible element containing "Joined campaign!" is rendered with success styling (green)

#### Scenario: Toast auto-dismisses after 3 seconds

- **Given** a toast is visible
- **When** 3000ms elapses
- **Then** the toast element is no longer rendered

#### Scenario: Toast renders error variant

- **Given** a component has called `useToast()` and mounted `<Toast />`
- **When** `showToast("Something went wrong", "error")` is called
- **Then** a visible element containing "Something went wrong" is rendered with error styling (red)

### Requirement: NavBar invitation count badge

The system SHALL display a count pill link to `/invitations` in the NavBar when the authenticated user has one or more pending invitations.

#### Scenario: Badge shows count when invitations exist

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` returns 2 pending invitations
- **When** the NavBar mounts
- **Then** a link labelled "Invitations (2)" with `href="/invitations"` is rendered

#### Scenario: Badge is hidden when no invitations

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` returns an empty list
- **When** the NavBar mounts
- **Then** no "Invitations" link is rendered

#### Scenario: Badge is hidden when unauthenticated

- **Given** the user is not authenticated
- **When** the NavBar renders
- **Then** no "Invitations" link is rendered and no fetch to `/api/me/invitations` is made

#### Scenario: NavBar fetch failure does not break navigation

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` throws a network error
- **When** the NavBar mounts
- **Then** the NavBar renders without crashing and no "Invitations" link is shown

### Requirement: `/invitations` inbox page

The system SHALL provide a `ProtectedRoute` page at `/invitations` that lists the authenticated user's pending campaign invitations.

#### Scenario: Inbox lists pending invitations

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` returns `[{ id, campaignId, campaignName: "Lost Mine", invitedBy: "dm_alice", invitedAt: <timestamp> }]`
- **When** the user navigates to `/invitations`
- **Then** the page renders a row showing "Lost Mine", "dm_alice", and a relative time string (e.g., "2 days ago")

#### Scenario: Inbox shows empty state

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` returns an empty list
- **When** the user navigates to `/invitations`
- **Then** the page renders a "No pending invitations" message and no invite rows

#### Scenario: Inbox shows loading state

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` has not yet resolved
- **When** the page renders
- **Then** a loading indicator is shown

### Requirement: Accept invitation flow

The system SHALL allow an invited player to accept a campaign invitation from the inbox.

#### Scenario: Accept removes invite from list and shows toast

- **Given** the inbox displays a pending invitation for "Lost Mine of Phandelver"
- **When** the user clicks "Accept"
- **And** `PATCH /api/campaigns/[id]/members/me` with `{ action: "accept" }` succeeds
- **Then** the invite row is removed from the list immediately
- **And** a success toast containing "Joined" and "Lost Mine of Phandelver" is shown

#### Scenario: Accept failure shows error banner

- **Given** the inbox displays a pending invitation
- **When** the user clicks "Accept"
- **And** `PATCH /api/campaigns/[id]/members/me` returns a non-OK response
- **Then** an `ErrorBanner` is rendered with a relevant error message
- **And** the invite row remains in the list

### Requirement: Decline invitation flow

The system SHALL allow an invited player to decline a campaign invitation from the inbox.

#### Scenario: Decline removes invite from list and shows toast

- **Given** the inbox displays a pending invitation for "Curse of Strahd"
- **When** the user clicks "Decline"
- **And** `PATCH /api/campaigns/[id]/members/me` with `{ action: "decline" }` succeeds
- **Then** the invite row is removed from the list immediately
- **And** a success toast containing "Declined" and "Curse of Strahd" is shown

#### Scenario: Decline failure shows error banner

- **Given** the inbox displays a pending invitation
- **When** the user clicks "Decline"
- **And** `PATCH /api/campaigns/[id]/members/me` returns a non-OK response
- **Then** an `ErrorBanner` is rendered with a relevant error message
- **And** the invite row remains in the list

### Requirement: NavBar — authenticated nav link set

The NavBar SHALL conditionally render an "Invitations (N)" link when the authenticated user has pending invitations (N > 0).

#### Scenario: Invitations link appears alongside existing nav links

- **Given** the user is authenticated with 1 pending invitation
- **When** the NavBar mounts
- **Then** "Invitations (1)" is rendered as a link in the same nav row as Campaigns, Encounters, etc.

### Requirement: Non-blocking NavBar invitation count fetch

The NavBar SHALL render all primary navigation links immediately without blocking on the `/api/me/invitations` fetch, displaying the invitation badge asynchronously once the fetch resolves.

#### Scenario: NavBar invitation fetch does not delay initial render

- **Given** the user navigates to any page
- **When** the NavBar mounts
- **Then** all existing nav links (Campaigns, Encounters, etc.) are rendered immediately without waiting for the invitations fetch to resolve
- **And** the badge appears asynchronously once the fetch completes

### Requirement: Inbox fetch error recovery

When `GET /api/me/invitations` returns a non-OK response on `/invitations`, the page SHALL display an `ErrorBanner` with an error message and render no invite rows.

#### Scenario: Inbox fetch failure shows error state

- **Given** the user is authenticated
- **And** `GET /api/me/invitations` returns a non-OK response
- **When** the user navigates to `/invitations`
- **Then** an `ErrorBanner` is rendered with an error message
- **And** no invite rows are shown
