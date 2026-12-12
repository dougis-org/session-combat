## Purpose

Define the six Player and Shared in-app help articles under `content/help/player/` and `content/help/shared/`, their Phase 5 UX accuracy, contextual route and anchor contracts, independent content integrity, and synchronized topic registry generation.

## ADDED Requirements

### Requirement: Player Workflow Guides

The system SHALL provide three `kind: workflow` help articles with `roles: [player]` and distinct category orders `1`, `2`, and `3` under `content/help/player/` covering the end-to-end Player Join & Play flow, character creation/D&D Beyond import and re-sync, and campaign invite acceptance and party assignment.

#### Scenario: Player quickstart checklist and hero card eligibility

- **Given** `content/help/player/quickstart.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `player/quickstart`, `roles` is `["player"]`, `kind` is `"workflow"`, `order` is `1`, it documents the five-step Join & Play checklist (Create Account -> Build or Import Character -> Accept Campaign Invite -> Assign Character to Party -> Open Chat & Roll Dice during Live Session), and the slug is public and player-visible so `HelpLanding` can surface it as the "Player Quickstart" hero card

#### Scenario: Characters and D&D Beyond guide coverage

- **Given** `content/help/player/characters-and-dndbeyond.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `player/characters-and-dndbeyond`, `roles` is `["player"]`, `kind` is `"workflow"`, `order` is `2`, and its body covers manual creation (multiclass rows, stats, skills, defenses, `sense range` line format, actions), D&D Beyond Import (Public privacy setting, URL format, normalization warnings, duplicate-name overwrite), and `/characters/[id]` Re-Sync with an explicit full-overwrite warning (current/temp HP, local edits, and active conditions reset)

#### Scenario: Joining campaigns and parties guide coverage

- **Given** `content/help/player/joining-campaigns-and-parties.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `player/joining-campaigns-and-parties`, `roles` is `["player"]`, `kind` is `"workflow"`, `order` is `3`, and its body covers finding invites (`Invitations (N)` badge, `/invitations`, `/campaigns`), accepting invites with the post-accept `"Open Campaign" (rendered with a trailing arrow glyph; assert the label text only)` link, assigning characters in `PartyMembershipPanel` (`"Assign Your Characters to This Party"` heading and `"Create or Import Character"` link to `/characters`), `PlayerCampaignCard` `Members` and `Session Log` links, and reading Session Journal recaps at `/campaigns/[id]/sessions`

### Requirement: Shared Reference Guides

The system SHALL provide three `kind: reference` help articles with `roles: [shared]` and distinct category orders `1`, `2`, and `3` under `content/help/shared/` covering account rules and `/profile` preferences, campaign chat and 3D dice rolling, and the `/spells` reference.

#### Scenario: Account and preferences guide coverage

- **Given** `content/help/shared/account-and-preferences.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `shared/account-and-preferences`, `roles` is `["shared"]`, `kind` is `"reference"`, `order` is `1`, and its body covers `/register` inline username rules (4–20 chars, `[a-zA-Z0-9_-]`, reserved words) and password rules, password recovery (`/forgot-password` and `/reset-password` (live password checklist shared with `/register`)), and `/profile` settings (documented by the UI labels in `app/profile/page.tsx` — e.g. "Dice Animation", "Dice Surface", "Dice Material", foreground/background colors, send-to-chat, pinned chat, auto-scroll, inline help hints — never the dotted preference keys, and note "Dice Animation" is the inverse of the stored `dice.disableAnimation`)

#### Scenario: Campaign chat and dice guide coverage

- **Given** `content/help/shared/campaign-chat-and-dice.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `shared/campaign-chat-and-dice`, `roles` is `["shared"]`, `kind` is `"reference"`, `order` is `2`, and its body covers `CampaignChat` (expand, pin, resize, full-height side-panel mode, `Group` / `DM-only` / `Whisper` with persistent recipient picker, fullscreen scene lightboxes), `GlobalDiceFab` (`d4`–`d20` pool up to 20/die + `Mod` flat modifier input vs instant `d%`, 15-die visual cap while summing all dice, active-session requirement for `"Send to session chat"`), and the per-user boundary of `/campaigns/[id]/combat`

#### Scenario: Spell reference guide coverage

- **Given** `content/help/shared/spell-reference.md` is loaded by `getAllArticles()`
- **When** inspecting its metadata and rendered body
- **Then** its slug is `shared/spell-reference`, `roles` is `["shared"]`, `kind` is `"reference"`, `order` is `3`, and its body covers opening `/spells` from the top `NavBar` `Spells` link, filtering by name, school, and Concentration (`C`) badge, and current standalone reference boundaries

### Requirement: Contextual Route Resolution and Anchor Contracts

The system SHALL declare valid App Router `routes`, closed-set `related` slugs, and bounded `anchors` frontmatter across all six articles so `resolveContextualHelp` selects the intended primary guide on player and shared screens and downstream inline `HelpTip` anchors resolve reliably.

#### Scenario: Contextual primary guide resolves on player and shared routes

- **Given** all articles returned by `getAllArticles()`
- **When** calling `resolveContextualHelp(pathname, { isDM: false, isAdmin: false }, articles)`
- **Then** `/campaigns` resolves `player/quickstart` as `primary` and `player/joining-campaigns-and-parties` in `secondary`, `/invitations` and `/campaigns/abc` and `/campaigns/abc/sessions` resolve `player/joining-campaigns-and-parties` as `primary`, `/characters` and `/characters/abc` resolve `player/characters-and-dndbeyond` as `primary`, `/register` and `/profile` resolve `shared/account-and-preferences` as `primary`, `/campaigns/abc/combat` resolves `shared/campaign-chat-and-dice` as `primary`, and `/spells` resolves `shared/spell-reference` as `primary`

#### Scenario: Frontmatter anchors expose bounded inline tip copy

- **Given** all six new articles parsed by `HelpArticleMetaSchema`
- **When** inspecting `anchors` frontmatter keys and rendered headings
- **Then** `player/characters-and-dndbeyond` declares `dndbeyond-import` and `resync-overwrite`, `player/joining-campaigns-and-parties` declares `assign-party`, `shared/campaign-chat-and-dice` declares `visibility` and `dice-fab`, `player/quickstart` declares `join-and-play`, `shared/account-and-preferences` declares `username-rules` and `profile-settings`, `shared/spell-reference` declares `spell-filters`, every anchor `tip` is 260 characters or fewer, and every declared anchor key matches a heading ID in that article's rendered HTML

#### Scenario: Player workflow articles chain cleanly in WorkflowStepper

- **Given** all public articles returned by `getAllArticles()`
- **When** calling `getWorkflowNeighbors` for `player/quickstart`, `player/characters-and-dndbeyond`, and `player/joining-campaigns-and-parties`
- **Then** `player/quickstart` has `next: player/characters-and-dndbeyond`, `player/characters-and-dndbeyond` has `prev: player/quickstart` and `next: player/joining-campaigns-and-parties`, and `player/joining-campaigns-and-parties` has `prev: player/characters-and-dndbeyond`

### Requirement: Generated Topic Registry Synchronization

The system SHALL synchronize `lib/help/topics.ts` with all Markdown files under `content/help/` via `scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` match disk frontmatter with zero drift.

#### Scenario: Topic IDs and tips match disk frontmatter

- **Given** the six new articles exist under `content/help/player/` and `content/help/shared/` and `node scripts/generate-help-topics.js` has been executed
- **When** running `tests/unit/help/topics.test.ts`
- **Then** `findTopicDrift(HELP_TOPIC_IDS, onDisk)` returns `{ missing: [], extra: [] }` and `HELP_TIPS` equals the titles, summaries, and anchors of every article on disk

### Requirement: Content Integrity and Brand Voice Compliance

The system SHALL pass all `tests/unit/help/contentIntegrity.test.ts` checks independently on disk, enforcing `docs/design-system/README.md` brand voice (zero emoji, zero exclamation marks outside callout markers) and closed-set internal links without depending on unmerged sibling articles.

#### Scenario: Independent content integrity validation

- **Given** only `shared/help-system-overview.md` and the six articles from this change exist under `content/help/`
- **When** executing `tests/unit/help/contentIntegrity.test.ts`
- **Then** `checkFrontmatter`, `checkRelated`, `checkInternalLinks`, `checkRoutes`, `checkVoice`, and `checkUniqueness` produce zero violations

#### Scenario: Brand voice excludes emoji and exclamation marks

- **Given** all six authored articles in `content/help/player/` and `content/help/shared/`
- **When** `checkVoice` scans `title`, `summary`, `body`, and `anchors`
- **Then** zero emoji characters and zero exclamation marks outside `[!TIP]` / `[!NOTE]` / `[!WARNING]` callout markers are detected

### Requirement: Rendered HTML Safety

The system SHALL render all six Markdown articles through `renderHelpMarkdown` with sanitized HTML output and valid heading anchors, introducing no raw script tags or unsafe attributes. (For topic registry and frontmatter schema validation, see functional scenarios `Topic IDs and tips match disk frontmatter` and `Frontmatter anchors expose bounded inline tip copy`.)

#### Scenario: Rendered articles sanitize HTML and produce valid heading anchors

- **Given** all six authored articles loaded via `getAllArticles()`
- **When** rendering each article with `renderHelpMarkdown(article.body)`
- **Then** `html` is non-empty, contains no `<script` tags or `on*=` event handler attributes, and `headings` contains non-empty unique IDs
