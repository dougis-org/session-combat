# help-drawer Specification

## Purpose

Defines the global help provider and slide-over help drawer: contextual and searchable guides, inline article reading, keyboard shortcuts, feedback handoff and the global `?` shortcut.

## Requirements

### Requirement: Global help provider

The system SHALL mount `HelpProvider` in `app/providers.tsx` exposing `openHelp(slug?, anchor?)`, `closeHelp()`, `openFeedback()` and drawer state via `useHelp()`, without unmounting or remounting page content.

#### Scenario: Provider exposes help actions

- **Given** a component under `AppProviders` calls `useHelp()`
- **When** it calls `openHelp()`, then `closeHelp()`
- **Then** `isOpen` is `true` after the first call and `false` after the second, and `slug` and `anchor` are `null` when none were passed

#### Scenario: Page content stays mounted

- **Given** a stateful child (counter at 3) rendered inside `HelpProvider`
- **When** `openHelp()` and `closeHelp()` are called
- **Then** the child is never unmounted and its counter still reads 3

#### Scenario: Hook outside provider fails clearly

- **Given** a component rendered without `HelpProvider`
- **When** it calls `useHelp()`
- **Then** it throws an error naming `HelpProvider`

### Requirement: Contextual For This Page section

The system SHALL show a "For This Page" section listing the primary and secondary articles from `resolveContextualHelp(pathname, { isDM, isAdmin })` when no search query is entered.

#### Scenario: Contextual articles are shown

- **Given** the pathname is `/campaigns/c1/combat` and the resolver returns two articles
- **When** the drawer opens with an empty query
- **Then** a "For This Page" heading lists both titles in resolver order

#### Scenario: No contextual match hides the section

- **Given** the resolver returns no articles
- **When** the drawer opens
- **Then** no "For This Page" heading is rendered and the guide list is shown

#### Scenario: Role pill defaults from campaign role

- **Given** the user is an active DM of the campaign in the pathname
- **When** the drawer opens
- **Then** the `DM` pill is selected; for a non-DM member on a campaign path `Player` is selected; on a non-campaign path `All` is selected

### Requirement: Instant search with role filter

The system SHALL filter articles client-side with `fuse.js` as the user types and SHALL restrict results by the selected `All`, `DM` or `Player` pill.

#### Scenario: Search filters by role

- **Given** an index with a `dm` article "Running Combat" and a `player` article "Joining a Campaign"
- **When** the user types "combat" with the `Player` pill selected
- **Then** "Running Combat" is not listed

#### Scenario: Empty results message

- **Given** a query matching no article
- **When** results render
- **Then** the text "No guides match" and the query are shown, with no list items

### Requirement: Inline article reader with anchor jump

The system SHALL render a selected article inside the drawer with a back control, scroll to the requested anchor, and show an "Open full guide" link to `/help/<slug>`.

#### Scenario: Deep link opens the section

- **Given** `openHelp("dm/running-combat", "concentration")` is called and the article HTML contains `id="concentration"`
- **When** the article finishes loading
- **Then** the reader is shown and `scrollIntoView` is called on the `#concentration` element

#### Scenario: Back returns to the list

- **Given** the reader is showing an article
- **When** the user activates "Back"
- **Then** the list view is shown with the previous query and role pill preserved

#### Scenario: Full guide link targets the slug

- **Given** the reader shows `dm/running-combat`
- **When** the link is inspected
- **Then** "Open full guide" has `href` `/help/dm/running-combat`

#### Scenario: Missing article shows fallback

- **Given** `openHelp("nope/missing")` or an article request that fails
- **When** the reader resolves
- **Then** the message "Could not load this guide" with a Back control is shown and no anchor scroll is attempted

### Requirement: Article content route

The system SHALL expose `GET /api/help/articles/[...slug]` returning `{ slug, title, html, headings }` (registry-rendered HTML) for known slugs and `404` for unknown or malformed slugs.

#### Scenario: Known slug returns article content

- **Given** the registry contains `dm/running-combat`
- **When** the route is called with that slug
- **Then** status is `200` and the JSON contains `title`, `html` and `headings`

#### Scenario: Unknown slug returns 404

- **Given** no article `dm/missing`
- **When** the route is called with that slug
- **Then** status is `404` and no registry or filesystem detail is in the body

### Requirement: Keyboard Shortcuts tab

The system SHALL provide a `Shortcuts` tab listing combat, chat and global shortcuts, with key combinations rendered in IBM Plex Mono.

#### Scenario: Shortcuts tab lists groups

- **Given** the drawer is open on the Guides tab
- **When** the user activates the `Shortcuts` tab
- **Then** groups "Global", "Combat" and "Chat" are shown, "Global" includes `?` and `Esc`, and "Combat" includes `Enter` (Damage) and `Shift+Enter` (Heal)

### Requirement: Help Center link availability

The system SHALL render the "Open Help Center" and "Open full guide" links only while the `/help` destination (#899) exists, and SHALL otherwise render them as disabled, non-navigating controls with `aria-disabled="true"`.

#### Scenario: Links degrade when the Help Center is unavailable

- **Given** the adapter reports the Help Center as unavailable
- **When** the footer and reader render
- **Then** "Open Help Center" and "Open full guide" have no `href`, are `aria-disabled="true"`, and activating them navigates nowhere

### Requirement: Pinned footer actions

The system SHALL pin a footer with an "Open Help Center" link to `/help` and a "Send Feedback / Report Bug" button that opens the existing `FeedbackModal`.

#### Scenario: Footer stays visible in reader

- **Given** the reader is showing a long article
- **When** the drawer renders
- **Then** the footer with both actions is present outside the scroll region

#### Scenario: Feedback opens from footer

- **Given** the drawer is open
- **When** the user activates "Send Feedback / Report Bug"
- **Then** the drawer closes and `FeedbackModal` is open

### Requirement: Global question-mark shortcut

The system SHALL open the drawer on `?` or `Shift+?` unless the event target is an `input`, `textarea`, `select` or `contenteditable` element or its descendant, a modifier key (Ctrl, Meta, Alt) is held, or another modal dialog is open.

#### Scenario: Question mark opens help outside inputs

- **Given** focus is on `document.body`
- **When** the user presses `?`
- **Then** the drawer opens

#### Scenario: Question mark is ignored in editable fields

- **Given** focus is in a textarea, a text input, a select, or a `contenteditable` element (or a descendant)
- **When** the user presses `?`
- **Then** the drawer stays closed and the keystroke is not prevented

#### Scenario: Question mark is ignored while a modal is open

- **Given** a `Modal` dialog is open, or Ctrl, Meta or Alt is held
- **When** the user presses `?` with focus on a button
- **Then** the drawer stays closed

#### Scenario: Question mark is ignored while the drawer is open

- **Given** the drawer is already open
- **When** the user presses `?` outside an editable field
- **Then** the drawer stays open and its state (query, reader) is unchanged

### Requirement: Accessible slide-over behavior

The system SHALL render the drawer as an `aria-modal` Radix `Dialog` with a trapped, restored focus, `Escape` closing only the drawer, and a full-width layout below the `sm` breakpoint (panel width 420px at `sm` and above).

#### Scenario: Focus is trapped and restored

- **Given** a button has focus and opens the drawer
- **When** the drawer opens, Tab is pressed past the last control, and then the drawer closes
- **Then** focus wraps within the drawer and returns to the original button

#### Scenario: Focus is restored after programmatic or shortcut open

- **Given** an element has focus and the drawer is opened via `openHelp()` or the `?` shortcut (no click on a trigger)
- **When** the drawer closes
- **Then** focus returns to the element that was focused at the moment of opening, or to `document.body` if it was removed

#### Scenario: Escape closes only the drawer

- **Given** the drawer is open over a page with the `CampaignChat` dock expanded
- **When** the user presses `Escape`
- **Then** the drawer closes, the keydown is `defaultPrevented`, and the dock stays expanded

#### Scenario: Layout is responsive

- **Given** the drawer is open
- **When** its panel classes are inspected
- **Then** they include `w-full` and `sm:w-[420px]` and an `aria-modal="true"` dialog role with an accessible title

### Requirement: Search index built once

The system SHALL construct the Fuse search index once per page session and SHALL filter results without network requests while typing.

#### Scenario: Index built once

- **Given** the drawer is opened and closed three times
- **When** the search index is requested
- **Then** the Fuse instance is constructed once, and typing a query re-renders results without a network request

### Requirement: Article route input safety

The system SHALL resolve article slugs only against the registry allowlist, SHALL return only HTML sanitized server-side (no scripts, event-handler attributes, or `javascript:`/`data:` URLs), and SHALL insert reader HTML only from the route response.

#### Scenario: Unsafe markup is stripped

- **Given** a fixture article whose Markdown contains a `<script>` tag, an `onerror` attribute, and a `javascript:` link
- **When** the route returns its `html`
- **Then** the response contains no `<script>`, no `on*` attributes, and no `javascript:` URL

#### Scenario: Slug is allowlisted

- **Given** a request for `/api/help/articles/..%2F..%2Fpackage.json`
- **When** the route handles it
- **Then** no path outside the registry is read (status behavior: see functional scenario "Unknown slug returns 404")

#### Scenario: Reader HTML comes only from the route response

- **Given** the route returns registry-rendered HTML
- **When** the reader renders it
- **Then** the HTML is inserted only from the route response, never from the URL, query, or `openHelp` arguments

### Requirement: Listener cleanup

The system SHALL remove the global shortcut listener when `HelpProvider` unmounts.

#### Scenario: Shortcut listener cleaned up

- **Given** `HelpProvider` mounts and then unmounts
- **When** `?` is pressed afterward
- **Then** no handler runs (document listener count returns to its prior value)

**Traceability** (requirement -> task -> tests): Global help provider -> 2 -> T1-T3; For This Page -> 4 -> T4-T6; Instant search -> 5 -> T7, T8; Inline reader -> 6 -> T9-T12; Article route -> 1 -> T13, T14; Shortcuts tab -> 7 -> T15; Pinned footer -> 8 -> T16, T17; Question-mark shortcut -> 9 -> T18-T20, T27; Accessible slide-over -> 3 -> T21-T23; Search index once -> 5 -> T24; Route input safety -> 1, 6 -> T14, T26, T28; Help Center link availability -> 8 -> T29; Focus restoration -> 2, 3 -> T21, T30; Listener cleanup -> 9 -> T25.
