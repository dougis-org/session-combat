## Purpose

Defines the in-app troubleshooting and FAQ documentation articles under `content/help/troubleshooting/`, their route-contextual resolution, topic registry synchronization, and independent content-integrity compliance for issue `#907`.

## ADDED Requirements

### Requirement: D&D Beyond Import and Sync Troubleshooting Article

The system SHALL provide `content/help/troubleshooting/dndbeyond-import-and-sync.md` (`slug: troubleshooting/dndbeyond-import-and-sync`, `kind: troubleshooting`, `roles: [player, shared]`, `order: 1`) documenting D&D Beyond import failures, normalization warnings, duplicate-name conflict handling, and destructive re-sync behavior, mapped to `/characters` and `/characters/*`.

#### Scenario: D&D Beyond troubleshooting article documents all four failure modes

- **Given** `content/help/troubleshooting/dndbeyond-import-and-sync.md` is loaded via `getArticleBySlug("troubleshooting/dndbeyond-import-and-sync")`
- **When** the article body and frontmatter `anchors` are inspected
- **Then** the article explains why private D&D Beyond character sheets fail (and how to switch privacy to Public), how normalization warnings work, how duplicate-name conflicts are handled, and why re-sync resets current/temp HP and local edits.

#### Scenario: D&D Beyond troubleshooting article resolves on character routes

- **Given** all help articles are loaded from `content/help/`
- **When** `resolveContextualHelp("/characters", { isDM: false, isAdmin: false }, articles)` and `resolveContextualHelp("/characters/abc", { isDM: false, isAdmin: false }, articles)` are called
- **Then** `troubleshooting/dndbeyond-import-and-sync` appears in the returned contextual help (`primary` or `secondary`).

### Requirement: Dice and Session Chat Troubleshooting Article

The system SHALL provide `content/help/troubleshooting/dice-and-session-chat.md` (`slug: troubleshooting/dice-and-session-chat`, `kind: troubleshooting`, `roles: [shared]`, `order: 2`) documenting the active-session gate for `"Send to session chat"`, instant `d%` rolls, the 15-die visual cap, WebGL/animation preferences, SSE `"Reconnecting…"` recovery, and `group` FAB roll visibility.

#### Scenario: Dice and chat troubleshooting article documents all six system boundaries

- **Given** `content/help/troubleshooting/dice-and-session-chat.md` is loaded via `getArticleBySlug("troubleshooting/dice-and-session-chat")`
- **When** the article body and frontmatter `anchors` are inspected
- **Then** the article explains why `"Send to session chat"` requires an active session, why `d%` rolls immediately without a modifier, why pools over 15 dice show `+{N} more` while keeping an exact total, how WebGL fallback and `/profile` animation preferences work, how to recover from SSE `"Reconnecting…"`, and that FAB rolls post with the pool's visibility, which defaults to `group` (confirm against `useDicePoolState` before authoring).

#### Scenario: Dice and chat troubleshooting article resolves on session and profile routes

- **Given** all help articles are loaded from `content/help/`
- **When** `resolveContextualHelp` is called for `/campaigns/c1/sessions`, `/campaigns/c1/combat`, and `/profile` for either a DM or Player viewer
- **Then** `troubleshooting/dice-and-session-chat` appears in the returned contextual help (`primary` or `secondary`).

### Requirement: Multiplayer and Permissions Troubleshooting Article

The system SHALL provide `content/help/troubleshooting/multiplayer-and-permissions.md` (`slug: troubleshooting/multiplayer-and-permissions`, `kind: troubleshooting`, `roles: [shared]`, `order: 3`) documenting per-user combat state on `/campaigns/[id]/combat`, party character attachment on the `Members` tab, `Force end (recovery)`, and online network requirements.

#### Scenario: Multiplayer troubleshooting article documents combat, party, recovery, and network boundaries

- **Given** `content/help/troubleshooting/multiplayer-and-permissions.md` is loaded via `getArticleBySlug("troubleshooting/multiplayer-and-permissions")`
- **When** the article body and frontmatter `anchors` are inspected
- **Then** the article explains why `/campaigns/[id]/combat` shows personal per-user combat state rather than a live DM broadcast, why a newly accepted player must attach a character on the `Members` tab (`PartyMembershipPanel`) before appearing in the party, why `Force end (recovery)` exists for stuck active sessions, and current online/network requirements.

#### Scenario: Multiplayer troubleshooting article resolves on campaign and invitation routes

- **Given** all help articles are loaded from `content/help/`
- **When** `resolveContextualHelp` is called for `/campaigns`, `/campaigns/c1`, and `/invitations` for a Player viewer
- **Then** `troubleshooting/multiplayer-and-permissions` appears in the returned contextual help (`primary` or `secondary`).

### Requirement: Monsters and Spells Troubleshooting Article

The system SHALL provide `content/help/troubleshooting/monsters-and-spells.md` (`slug: troubleshooting/monsters-and-spells`, `kind: troubleshooting`, `roles: [dm, shared]`, `order: 4`) documenting read-only Global monsters (`Copy` first), JSON upload validation and duplicate skipping, Legendary/Lair action JSON authoring, and Admin-only Open5e sync.

#### Scenario: Monsters and spells troubleshooting article documents copy-first, JSON import, boss actions, and Open5e sync

- **Given** `content/help/troubleshooting/monsters-and-spells.md` is loaded via `getArticleBySlug("troubleshooting/monsters-and-spells")`
- **When** the article body and frontmatter `anchors` are inspected
- **Then** the article explains why Global monsters are read-only and must be copied first, JSON upload validation rules (5 MB limit, `[...]` or `{"monsters":[...]}` shape) and duplicate skipping, how to author Legendary and Lair actions via JSON, and why Open5e sync is restricted to Admin accounts.

#### Scenario: Monsters and spells troubleshooting article resolves on monster and spell routes

- **Given** all help articles are loaded from `content/help/`
- **When** `resolveContextualHelp` is called for `/monsters`, `/monsters/import`, `/spells`, and `/spells/import` for a DM viewer
- **Then** `troubleshooting/monsters-and-spells` appears in the returned contextual help (`primary` or `secondary`).

### Requirement: Independent Content Integrity and Cross-Link Hygiene

All four troubleshooting articles SHALL pass `tests/unit/help/contentIntegrity.test.ts` independently of unmerged sibling documentation PRs, with valid frontmatter, real `app/` route templates, resolvable `related` slugs and `/help/...` links, unique `troubleshooting` orders, and brand-voice compliance.

#### Scenario: All troubleshooting articles pass contentIntegrity.test.ts independently

- **Given** only `content/help/shared/help-system-overview.md` and the four `content/help/troubleshooting/*.md` articles exist on disk (plus any docs already merged to `main`)
- **When** `tests/unit/help/contentIntegrity.test.ts` runs
- **Then** zero violations are reported across `checkFrontmatter`, `checkRelated`, `checkInternalLinks`, `checkRoutes`, `checkVoice`, and `checkUniqueness`.

#### Scenario: All troubleshooting articles satisfy brand voice and schema limits

- **Given** the four troubleshooting articles are parsed with `HelpArticleMetaSchema` and checked with `checkVoice`
- **When** `title`, `summary`, `body`, and all `anchors` are validated
- **Then** every `title` is 3–90 characters, every `summary` is 10–200 characters, every anchor `tip` is 260 characters or fewer, and zero emoji or non-callout exclamation marks appear anywhere.

### Requirement: Generated Help Topic Registry Synchronization

`lib/help/topics.ts` SHALL be regenerated via `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` include all four `troubleshooting/*` slugs and match their on-disk frontmatter titles, summaries, and anchors with zero drift.

#### Scenario: Regenerated lib/help/topics.ts matches disk slugs and frontmatter tips

- **Given** all four troubleshooting articles exist under `content/help/troubleshooting/` and `node scripts/generate-help-topics.js` has been executed
- **When** `tests/unit/help/topics.test.ts` runs
- **Then** `findTopicDrift(HELP_TOPIC_IDS, onDisk)` returns `{ missing: [], extra: [] }` and `HELP_TIPS` deeply equals the on-disk frontmatter titles, summaries, and anchors.

### Requirement: Rendered Troubleshooting HTML Security

Rendered HTML produced from the four troubleshooting articles by `lib/help/render.ts` SHALL remain free of raw unsafe HTML or script injection. See functional scenario: `All troubleshooting articles pass contentIntegrity.test.ts independently` for link and schema validation.

#### Scenario: Rendered troubleshooting HTML strips raw unsafe markup

- **Given** each of the four troubleshooting articles is rendered through `renderHelpMarkdown`
- **When** the resulting HTML string is inspected
- **Then** it contains no `<script`, `onerror=`, `onload=`, or `javascript:` URI sequences while preserving valid heading `id` anchors.

### Requirement: Deterministic Topic Generation

Regenerating `lib/help/topics.ts` via `node scripts/generate-help-topics.js` SHALL be deterministic and idempotent across repeated executions.

#### Scenario: Topic generation is deterministic and idempotent

- **Given** `lib/help/topics.ts` has been generated from `content/help/**/*.md`
- **When** `node scripts/generate-help-topics.js` is executed a second time without modifying `content/help/`
- **Then** the bytes of `lib/help/topics.ts` after the second run are identical to its bytes captured immediately before that run (compare content, e.g. checksum, not `git diff` against the index).
