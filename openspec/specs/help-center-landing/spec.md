# help-center-landing Specification

## Purpose

Defines the public `/help` landing page: searching help, filtering by role, reaching role quickstarts and browsing articles by Diataxis kind, available to signed-in and signed-out visitors.

## Requirements

### Requirement: Landing page is public and statically rendered

The system SHALL serve `/help` without authentication, outside `ProtectedRoute`, as a statically rendered page with fixed metadata.

#### Scenario: Public access without sign-in

- **Given** a visitor with no session cookie
- **When** they request `/help`
- **Then** the response is 200, the page heading is visible, and the browser URL remains `/help` (no redirect to `/login`)

#### Scenario: Landing metadata

- **Given** the `/help` route
- **When** `generateMetadata` runs
- **Then** it returns a non-empty title containing "Help" and a non-empty description

### Requirement: Search help articles

The system SHALL provide a search input on `/help` that ranks articles via the `fuse.js` search helper over title, summary, headings and keywords, and replaces the browse view with results while the query is non-empty.

#### Scenario: Search ranks results

- **Given** two articles where only one has "concentration" in its title
- **When** the user types "concentration"
- **Then** the title-match article is listed first and each result links to `/help/<slug>`

#### Scenario: No results message

- **Given** a query matching no article
- **When** the query is entered
- **Then** a "No articles match" message is shown and the browse sections are hidden

#### Scenario: Clearing search restores browse

- **Given** a non-empty query showing results
- **When** the query is cleared
- **Then** the quickstart cards and browse sections are shown again

### Requirement: Role switcher filters content

The system SHALL provide a role switcher with `All`, `Dungeon Master` and `Player` options (default `All`) that filters search results and browse sections; `shared` articles match every option.

#### Scenario: Role switcher filters

- **Given** one `dm`, one `player` and one `shared` article
- **When** the user selects `Player`
- **Then** the player and shared articles are listed and the dm article is not

#### Scenario: Role switcher state is exposed

- **Given** the landing page
- **When** a role option is selected
- **Then** that button has `aria-pressed="true"` and the others `aria-pressed="false"`

### Requirement: Admin-only articles are not published

The system SHALL exclude articles whose roles are only `admin` from the landing, search results and browse sections; mixed-role articles remain listed.

#### Scenario: Admin-only articles hidden

- **Given** one `admin`-only article and one `dm`+`admin` article
- **When** `/help` renders with role `All` and the user searches for either title
- **Then** only the `dm`+`admin` article is listed

### Requirement: Role quickstart cards

The system SHALL show "DM Quickstart" and "Player Quickstart" hero cards linking to `/help/dm/quickstart` and `/help/player/quickstart`, omitting a card whose article does not exist.

#### Scenario: Quickstart cards link

- **Given** both quickstart articles exist
- **When** `/help` renders
- **Then** both cards are visible with those hrefs

#### Scenario: Missing quickstart hides card

- **Given** no `player/quickstart` article
- **When** `/help` renders
- **Then** the Player Quickstart card is absent and the page renders without error

### Requirement: Browse by Diataxis kind

The system SHALL group articles into sections labelled Workflows, Feature Reference, Quick Reference and Troubleshooting (kinds `workflow`, `reference`, `quick-ref`, `troubleshooting`), ordered by `order` then slug.

#### Scenario: Browse groups by kind

- **Given** articles of all four kinds
- **When** `/help` renders with role `All`
- **Then** four labelled sections appear, each listing only its kind in ascending `order`

#### Scenario: Empty section hidden

- **Given** no `troubleshooting` articles for the selected role
- **When** the landing renders
- **Then** the Troubleshooting section is not rendered

### Requirement: Performance budget

The system SHALL keep help pages statically generated and free of server-only parsing code in client bundles.

#### Scenario: No Markdown parser in the client bundle

- **Given** the production build
- **When** the `/help` client chunks are inspected
- **Then** they contain only the client-safe search bundle and no `unified`, `remark` or `gray-matter` modules

### Requirement: Accessible semantics

The system SHALL expose labelled, keyboard-operable landmarks and controls on help pages.

#### Scenario: Search is keyboard operable and labelled

- **Given** the landing page
- **When** the user tabs through the page
- **Then** the search input has an accessible name, the role buttons are focusable, and every result link is reachable in DOM order

### Requirement: Requirement-to-task traceability

The change SHALL keep every requirement mapped to design decisions, tasks and tests.

#### Scenario: Traceability map

- **Given** proposal element -> requirement: public routes -> Landing page is public and statically rendered; search -> Search help articles; role switcher -> Role switcher filters content; admin exposure -> Admin-only articles are not published; quickstart -> Role quickstart cards; Diataxis browse -> Browse by Diataxis kind
- **And** design decision -> requirement: Decision 1 -> Landing public/static, Performance budget; Decision 2 -> Browse, Role switcher, Admin-only; Decision 3 -> Search, Role switcher, Quickstart, Accessible semantics
- **And** requirement -> task: Landing public/static -> 3, 5, 6; Search -> 1, 3, 6; Role switcher -> 1, 3, 6; Admin-only -> 1, 3; Quickstart -> 3; Browse -> 1, 3; Performance budget -> 7; Accessible semantics -> 3
- **When** [tasks.md](../../changes/archive/2026-12-11-help-public-center/tasks.md) and [tests.md](../../changes/archive/2026-12-11-help-public-center/tests.md) are reviewed
- **Then** each requirement has at least one task and test case
