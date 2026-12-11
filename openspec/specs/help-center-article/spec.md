# help-center-article Specification

## Purpose

Defines public `/help/[...slug]` article pages: static generation, metadata, category sidebar, on-page TOC, role badges, workflow stepping, related guides and a feedback trigger.

## Requirements

### Requirement: Articles are public and statically generated

The system SHALL serve `/help/[...slug]` without authentication, generate one static page per article via `generateStaticParams`, derive `generateMetadata` from the article, and return 404 for unknown slugs and for `admin`-only articles. `admin`-only articles SHALL NOT appear in the sidebar, workflow stepper or related guides.

#### Scenario: Article public access

- **Given** a visitor with no session cookie and an existing article slug
- **When** they request `/help/<slug>`
- **Then** the response is 200 with the article title as the `h1` and no redirect to `/login`

#### Scenario: Static params cover all articles

- **Given** N public articles in the registry plus one `admin`-only article
- **When** `generateStaticParams` runs
- **Then** it returns N entries whose `slug` arrays joined by `/` equal each public article slug and omit the admin-only one

#### Scenario: Metadata from article

- **Given** an article with title T and summary S
- **When** `generateMetadata` runs for its slug
- **Then** the title contains T and the description equals S

#### Scenario: Admin-only article is not accessible

- **Given** an article whose roles are only `admin`
- **When** a visitor requests `/help/<slug>`
- **Then** the response is 404

#### Scenario: Admin-only articles are excluded from navigation

- **Given** an `admin`-only article that another article lists in `related` and that shares a workflow segment
- **When** a public article page renders
- **Then** the sidebar, Previous/Next links and Related Guides omit the admin-only article

#### Scenario: Unknown slug returns 404

- **Given** a slug with no article
- **When** the page is requested
- **Then** the response is 404

### Requirement: Category sidebar navigation

The system SHALL show a left sidebar listing articles grouped by category (kind) with the current article marked `aria-current="page"`.

#### Scenario: Sidebar lists categories

- **Given** articles in several kinds
- **When** an article page renders
- **Then** the sidebar lists each non-empty kind with links to `/help/<slug>`

#### Scenario: Current article marked

- **Given** the user is on `/help/dm/quickstart`
- **When** the sidebar renders
- **Then** only that entry has `aria-current="page"`

### Requirement: On This Page table of contents

The system SHALL render a sticky "On This Page" TOC of the article's level 2 and 3 headings, each linking to its in-page anchor.

#### Scenario: TOC links to headings

- **Given** an article with headings "Setup" and "Shortcuts"
- **When** the page renders
- **Then** the TOC contains links `#setup` and `#shortcuts` matching heading ids in the body

#### Scenario: No headings omits TOC

- **Given** an article without h2/h3 headings
- **When** the page renders
- **Then** no "On This Page" region is rendered

### Requirement: Role badges

The system SHALL show text badges `DM`, `Player` and `Admin` for article roles `dm`, `player` and `admin`, and no badge for `shared`.

#### Scenario: Role badges render

- **Given** an article with roles `dm` and `admin`
- **When** the page header renders
- **Then** badges "DM" and "Admin" are shown and no "Player" badge

#### Scenario: Shared shows no badge

- **Given** an article with roles `shared` only
- **When** the page header renders
- **Then** no role badge is rendered

### Requirement: Workflow stepper and related guides

The system SHALL show previous/next links to adjacent `workflow` articles within the same top-level slug segment (by `order`), and a "Related Guides" footer resolving the article's `related` slugs, skipping unknown slugs.

#### Scenario: Workflow stepper neighbors

- **Given** workflow articles `dm/a` (order 1), `dm/b` (2), `dm/c` (3)
- **When** `/help/dm/b` renders
- **Then** Previous links to `/help/dm/a` and Next to `/help/dm/c`; on `dm/a` no Previous link is shown

#### Scenario: Non-workflow has no stepper

- **Given** an article of kind `reference`
- **When** it renders
- **Then** no previous/next links are shown

#### Scenario: Related guides resolve

- **Given** `related` lists one existing and one unknown slug
- **When** the page renders
- **Then** "Related Guides" lists only the existing article and the page does not error

### Requirement: Feedback trigger

The system SHALL render a "Still stuck? Send Feedback" button on article pages that opens the existing `FeedbackModal`.

#### Scenario: Feedback trigger opens modal

- **Given** an article page
- **When** the user activates "Still stuck? Send Feedback"
- **Then** `FeedbackModal` opens with `isOpen=true`, and closing it returns focus to the trigger

### Requirement: Responsive design-system layout

The system SHALL follow `docs/design-system/README.md` (dark Tailwind palette, IBM Plex font variables, semantic role colors, no emoji) and remain usable at 375px and 1280px widths.

#### Scenario: Mobile layout collapses navigation

- **Given** a 375px viewport
- **When** an article page renders
- **Then** the sidebar is behind a disclosure, the TOC is hidden, and the page has no horizontal scroll

#### Scenario: Desktop shows three columns

- **Given** a 1280px viewport
- **When** an article page renders
- **Then** the sidebar, article body and TOC are all visible

#### Scenario: No emoji in chrome

- **Given** any help page
- **When** the rendered chrome text is scanned
- **Then** it contains no emoji characters

### Requirement: Accessible semantics

The system SHALL expose labelled, keyboard-operable landmarks and controls on help pages.

#### Scenario: Landmarks and TOC semantics

- **Given** an article page
- **When** the accessibility tree is inspected
- **Then** the sidebar and TOC are `nav` landmarks with distinct accessible names and the article body is within `main`

### Requirement: Requirement-to-task traceability

The change SHALL keep every requirement mapped to design decisions, tasks and tests.

#### Scenario: Traceability map

- **Given** proposal element -> requirement: static params/metadata/public -> Articles are public and statically generated; sidebar -> Category sidebar navigation; TOC -> On This Page table of contents; role badges -> Role badges; prev/next and related -> Workflow stepper and related guides; feedback -> Feedback trigger; design system/mobile -> Responsive design-system layout
- **And** design decision -> requirement: Decision 1 -> Articles public/static; Decision 2 -> Sidebar, Stepper/related; Decision 4 -> TOC, Responsive, Accessible semantics; Decision 5 -> Role badges, Feedback
- **And** requirement -> task: Public/static -> 5, 6, 7; Sidebar -> 1, 4; TOC -> 4; Role badges -> 4; Stepper/related -> 1, 4; Feedback -> 4; Responsive -> 2, 4, 6; Accessible semantics -> 4
- **And** prerender and bundle budgets: See functional scenario: Static params cover all articles, and the Performance budget requirement in `help-center-landing` (task 7)
- **When** [tasks.md](../../changes/archive/2026-12-11-help-public-center/tasks.md) and [tests.md](../../changes/archive/2026-12-11-help-public-center/tests.md) are reviewed
- **Then** each requirement has at least one task and test case
