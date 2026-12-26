# campaign-subnav Specification

## Purpose

Defines the shared campaign sub-page layout (`app/campaigns/[id]/layout.tsx`), including the campaign name header, route-aware tab bar, and continuous dark background surface across header, navigation, content, and chat.

## Requirements

### Requirement: Campaign name header in sub-nav

The system SHALL display the campaign name as a header above the tab bar on all campaign sub-pages (`/campaigns/[id]/*`), fetched from the existing `/api/campaigns/${id}` response.

#### Scenario: Campaign name shown in header

- **Given** a user navigates to any campaign sub-page (Members, Sessions, Prompts, or Library)
- **When** the layout mounts and the `/api/campaigns/${id}` fetch succeeds
- **Then** the campaign name is displayed as a visible header above the tab bar

#### Scenario: Header degrades gracefully on fetch failure

- **Given** a user navigates to any campaign sub-page
- **When** the `/api/campaigns/${id}` fetch fails or returns no name
- **Then** the tab bar still renders without an error; the name area is empty or omitted

### Requirement: Shared background surface across header, nav, content, and chat

The system SHALL render the campaign name header, the tab bar, the active sub-page's content (`{children}`), and the `CampaignChat` panel on one continuous dark background (`bg-gray-900`), owned by the shared layout (`app/campaigns/[id]/layout.tsx`), regardless of whether the chat panel is in its default or expanded (`isChatLarge`) state.

#### Scenario: Continuous background on default layout

- **Given** a user is on any campaign sub-page (`/campaigns/${id}`, `/campaigns/${id}/sessions`, `/campaigns/${id}/prompts`, `/campaigns/${id}/library`, or `/campaigns/${id}/combat`) with chat in its default (non-large) state
- **When** the layout renders
- **Then** the header, tab bar, and page content render with no visible background seam between them; the entire visible area uses the same `bg-gray-900` surface

#### Scenario: Continuous background with chat expanded

- **Given** a user is on any campaign sub-page with the chat panel expanded (`isChatLarge` is true)
- **When** the layout renders in its flex/side-by-side branch
- **Then** the header, tab bar, and page content within the `<main>` region still render on the same `bg-gray-900` surface with no visible seam

#### Scenario: Background does not depend on individual page content height

- **Given** a campaign sub-page whose content is shorter than the viewport (e.g., an empty Library page)
- **When** the layout renders
- **Then** the dark background still fills the full viewport height (via `min-h-screen` at the layout level), with no white gap below short content

### Requirement: Tab bar on campaign sub-pages

The system SHALL render a tab bar on all campaign sub-pages via the shared layout (Members, Sessions, Library, Encounters, and Combat for all members, plus Prompts and Guide for DMs), with the active tab visually indicated by a solid filled-pill background (`bg-blue-600`) and legible white text against the shared `bg-gray-900` surface. Inactive tabs SHALL render as plain gray text with no background chip or border.

#### Scenario: Core tabs render on Members page

- **Given** a DM is on `/campaigns/${id}` (Members page)
- **When** the layout renders
- **Then** the campaign tabs render, including Members, Sessions, Prompts, Library, Encounters, Combat, and Guide

#### Scenario: Active tab renders as a filled pill

- **Given** a user is on `/campaigns/${id}/prompts`
- **When** the layout renders
- **Then** the Prompts tab renders with a solid `bg-blue-600` background chip and white text, and is clearly legible against the surrounding `bg-gray-900` background

#### Scenario: Inactive tabs render as plain text with no chip or underline

- **Given** a user is on `/campaigns/${id}/prompts`
- **When** the layout renders
- **Then** the Members, Sessions, and Library tabs render as plain gray text with no background chip and no bottom-border underline

#### Scenario: Tab bar active-route matching is unchanged

- **Given** a user navigates between Members, Sessions, Prompts, and Library
- **When** the layout renders for each route
- **Then** exactly one tab is shown active at a time, using the same `pathname === ...` (Members) / `pathname.startsWith(...)` (Sessions, Prompts, Library) matching rules as before this change

#### Scenario: Sessions tab active on nested session routes

- **Given** a user is on a path starting with `/campaigns/${id}/sessions/` (e.g., a future sub-route)
- **When** the layout renders
- **Then** the Sessions tab is visually highlighted as active (via `startsWith` matching)

#### Scenario: Tab links navigate to correct routes

- **Given** a user is on any campaign sub-page
- **When** they click the Sessions tab
- **Then** they navigate to `/campaigns/${id}/sessions`

- **When** they click the Prompts tab
- **Then** they navigate to `/campaigns/${id}/prompts`

- **When** they click the Library tab
- **Then** they navigate to `/campaigns/${id}/library`

- **When** they click the Members tab
- **Then** they navigate to `/campaigns/${id}`

### Requirement: Campaign sub-page layout wrapping

The system SHALL wrap all campaign sub-page content with the campaign name header and tab bar, in addition to the existing `CampaignChat` component already rendered by the layout, with the dark background/theme (`bg-gray-900 min-h-screen text-white`) owned exclusively by the shared layout rather than duplicated in each individual sub-page component.

#### Scenario: Sub-page content still renders below tab bar

- **Given** a user navigates to any campaign sub-page
- **When** the layout renders with the filled-pill tab bar
- **Then** the page's existing content (`{children}`) renders below the tab bar, and `CampaignChat` still renders

#### Scenario: Individual sub-pages no longer own their own background wrapper

- **Given** any of the five campaign sub-page components (`page.tsx`, `sessions/page.tsx`, `prompts/page.tsx`, `library/page.tsx`, `combat/page.tsx`)
- **When** the component renders
- **Then** it no longer renders its own `min-h-screen bg-gray-900 text-white` (or equivalent) outer wrapper, relying instead on the shared layout for that background

### Requirement: Performance

The shared layout SHALL fetch the campaign name in a single request to `/api/campaigns/${id}` without issuing duplicate campaign fetches.

#### Scenario: Single fetch for campaign name in layout

- **Given** a user navigates to any campaign sub-page
- **When** the layout mounts
- **Then** exactly one fetch to `/api/campaigns/${id}` is made to resolve the campaign name

### Requirement: Security

All campaign sub-nav tab links SHALL point to `ProtectedRoute`-wrapped pages, and DM-only tabs (Prompts and Guide) SHALL be hidden from non-DM members.

#### Scenario: Non-DM member does not see DM-only tabs

- **Given** a signed-in non-DM player member on `/campaigns/${id}`
- **When** the campaign layout tab bar renders
- **Then** Members, Sessions, Library, Encounters, and Combat links are shown while Prompts and Guide are omitted

### Requirement: Reliability

The shared campaign layout SHALL render the tab bar and continuous `bg-gray-900` surface without error even when the campaign name fetch fails or page content is shorter than the viewport.

#### Scenario: Tab bar and background remain intact when campaign fetch fails

- **Given** `GET /api/campaigns/${id}` fails when mounting the campaign layout
- **When** the layout renders
- **Then** the tab bar and `bg-gray-900 min-h-screen` layout container still render without throwing an error
