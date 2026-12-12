## Purpose

Define the authored DM Combat Mastery guides (`content/help/dm/combat-setup-and-initiative.md`, `content/help/dm/combat-hp-damage-and-concentration.md`, `content/help/dm/combat-conditions-deathsaves-lair.md`), Quick-Reference cheat sheets (`content/help/reference/keyboard-shortcuts.md`, `content/help/reference/monster-json-schema.md`), their `#905`-aligned deep-link anchors, and synchronized `lib/help/topics.ts` generation.

## ADDED Requirements

### Requirement: DM Combat Setup and Initiative Guide

The help content directory MUST provide `content/help/dm/combat-setup-and-initiative.md` with valid frontmatter (`slug: dm/combat-setup-and-initiative`, `roles: [dm]`, `kind: workflow`, `order: 7`, `routes: ["/combat", "/campaigns/*/combat"]`), `#905`-ready anchors, and combat setup and initiative mechanics verified against the codebase.

#### Scenario: Setup and initiative article exists with valid metadata and anchors

- **Given** `content/help/dm/combat-setup-and-initiative.md` is loaded via `lib/help/registry.ts`
- **When** its frontmatter and rendered Markdown headings are inspected
- **Then** the article passes `HelpArticleMetaSchema` with `slug: "dm/combat-setup-and-initiative"`, `roles: ["dm"]`, `kind: "workflow"`, `order: 7`, and `routes: ["/combat", "/campaigns/*/combat"]`
- **And** `anchors` defines `quick-entry-merge` and `standalone-vs-campaign` (each with `title` and `tip` <= 260 chars) matching rendered heading IDs in the body.

#### Scenario: Setup and initiative article documents verified combat setup and sort mechanics

- **Given** the Markdown body of `content/help/dm/combat-setup-and-initiative.md`
- **When** checked against `lib/components/CombatSetupView.tsx`, `lib/components/InitiativeEntry.tsx`, `lib/components/ActiveCombatView.tsx`, and `lib/utils/combat.ts`
- **Then** the guide accurately documents standalone `/combat` vs campaign `/campaigns/[id]/combat` encounter scope, Party and Encounter filters, Quick Entry merging with library selections, Initiative wizard modes (Roll d20 with Advantage/Flat Bonus, Enter Dice Roll, Enter Total, and batch-rolling unrolled monsters), deterministic sort order (unrolled first, Initiative descending, `Lair -> Player -> Monster`, DEX descending, alphabetical name), and mid-combat additions with auto-renumbering.

### Requirement: DM Combat HP, Damage, and Concentration Guide

The help content directory MUST provide `content/help/dm/combat-hp-damage-and-concentration.md` with valid frontmatter (`slug: dm/combat-hp-damage-and-concentration`, `roles: [dm]`, `kind: workflow`, `order: 8`, `routes: ["/combat", "/campaigns/*/combat"]`), `#905`-ready anchors, and HP, typed damage, damage effects, and concentration mechanics verified against the codebase.

#### Scenario: HP, damage, and concentration article exists with valid metadata and anchors

- **Given** `content/help/dm/combat-hp-damage-and-concentration.md` is loaded via `lib/help/registry.ts`
- **When** its frontmatter and rendered Markdown headings are inspected
- **Then** the article passes `HelpArticleMetaSchema` with `slug: "dm/combat-hp-damage-and-concentration"`, `roles: ["dm"]`, `kind: "workflow"`, `order: 8`, and `routes: ["/combat", "/campaigns/*/combat"]`
- **And** `anchors` defines `hp-shortcuts`, `damage-effects`, and `concentration` (each with `title` and `tip` <= 260 chars) matching rendered heading IDs in the body.

#### Scenario: HP, damage, and concentration article documents verified damage and concentration rules

- **Given** the Markdown body of `content/help/dm/combat-hp-damage-and-concentration.md`
- **When** checked against `lib/combat/applyHpChange.ts`, `lib/combat/applyTypedDamage.ts`, `lib/utils/combat.ts`, `lib/constants.ts`, `lib/components/combatant-card/HpControls.tsx`, `lib/components/combatant-card/DamageEffectsPanel.tsx`, and `lib/components/CombatantCard.tsx`
- **Then** the guide accurately documents Damage/Heal/Temp HP controls (`Enter` and `Shift+Enter`), 5e non-stacking Temp HP, Undo HP stack, typed damage priority (`Immunity -> Resist+Vuln cancel -> Resist floor(1/2) -> Vuln 2x`; untyped bypasses all), all 7 preset and custom Temporary Damage Effects (selecting a damage type first in the HP dropdown), and Concentration tracking inside the `i` Detail Panel with the automatic CON Save DC banner (`max(10, floor(dmg / 2))`, cleared at 0 HP).

### Requirement: DM Combat Conditions, Death Saves, Lair, and Legendary Guide

The help content directory MUST provide `content/help/dm/combat-conditions-deathsaves-lair.md` with valid frontmatter (`slug: dm/combat-conditions-deathsaves-lair`, `roles: [dm]`, `kind: workflow`, `order: 9`, `routes: ["/combat", "/campaigns/*/combat"]`), `#905`-ready anchors, and condition, targeting, death-save, lair, legendary, and end-of-combat mechanics verified against the codebase.

#### Scenario: Conditions, death saves, and lair article exists with valid metadata and anchors

- **Given** `content/help/dm/combat-conditions-deathsaves-lair.md` is loaded via `lib/help/registry.ts`
- **When** its frontmatter and rendered Markdown headings are inspected
- **Then** the article passes `HelpArticleMetaSchema` with `slug: "dm/combat-conditions-deathsaves-lair"`, `roles: ["dm"]`, `kind: "workflow"`, `order: 9`, and `routes: ["/combat", "/campaigns/*/combat"]`
- **And** `anchors` defines `condition-expiry`, `death-saves`, and `lair-and-legendary` (each with `title` and `tip` <= 260 chars) matching rendered heading IDs in the body.

#### Scenario: Conditions, death saves, and lair article documents verified tactical mechanics

- **Given** the Markdown body of `content/help/dm/combat-conditions-deathsaves-lair.md`
- **When** checked against `lib/combat/conditionExpiry.ts`, `lib/combat/removedFromPlay.ts`, `lib/combat/deathSaves.ts`, `lib/combat/combatEnd.ts`, `lib/utils/combat.ts`, `lib/components/ActiveCombatView.tsx`, `lib/components/LairActionsSlot.tsx`, `lib/components/LegendaryActionsPanel.tsx`, and `lib/components/TargetActionModal.tsx`
- **Then** the guide accurately documents condition catalog and custom durations, round-wrap duration decrement timing, Banished (`removedFromPlay`) exclusion from turn order and targeting, Targeting chips and `TargetActionModal`, Player Death Saves (Nat 20 revive at 1 HP, Nat 1 double failure, instant death at `>= maxHp`, manual second failure toggle for melee crits), Lair Actions (Initiative 20, charges, Skip), Legendary Actions (lightning badge, auto-reset on own turn), Restart Round, and Auto-End Combat prompts.

### Requirement: Keyboard Shortcuts Quick-Reference Cheat Sheet

The help content directory MUST provide `content/help/reference/keyboard-shortcuts.md` with valid frontmatter (`slug: reference/keyboard-shortcuts`, `roles: [dm, player, shared]`, `kind: quick-ref`, `order: 1`, `routes: ["/combat", "/campaigns/*/combat", "/help"]`) and scannable shortcut tables verified against the codebase.

#### Scenario: Keyboard shortcuts article exists with valid metadata and anchors

- **Given** `content/help/reference/keyboard-shortcuts.md` is loaded via `lib/help/registry.ts`
- **When** its frontmatter and rendered Markdown headings are inspected
- **Then** the article passes `HelpArticleMetaSchema` with `slug: "reference/keyboard-shortcuts"`, `roles: ["dm", "player", "shared"]`, `kind: "quick-ref"`, `order: 1`, and `routes: ["/combat", "/campaigns/*/combat", "/help"]`
- **And** `anchors` defines `combat-shortcuts` and `global-and-chat-shortcuts` (each with `title` and `tip` <= 260 chars) matching rendered heading IDs in the body.

#### Scenario: Keyboard shortcuts article covers Combat, Chat, Modals, and Help shortcuts

- **Given** the Markdown body of `content/help/reference/keyboard-shortcuts.md`
- **When** checked against `lib/components/combatant-card/HpControls.tsx`, `lib/components/help/shortcuts.ts`, and chat/modal keyboard handlers
- **Then** the article provides GFM tables using `<kbd>` markup covering Combat (`Enter` Damage, `Shift+Enter` Heal/Set Temp, listbox `Arrow`/`Home`/`End`), Chat (`Enter` send, `Shift+Enter` newline, `Escape`), Modals (`Escape`, focus-trapped `Tab`/`Shift+Tab`), and Help (`?` outside editable fields).

### Requirement: Monster JSON Schema Quick-Reference Cheat Sheet

The help content directory MUST provide `content/help/reference/monster-json-schema.md` with valid frontmatter (`slug: reference/monster-json-schema`, `roles: [dm, admin]`, `kind: quick-ref`, `order: 2`, `routes: ["/monsters", "/monsters/import"]`), `#905`-ready anchors, and JSON upload rules verified against the codebase.

#### Scenario: Monster JSON schema article exists with valid metadata and anchors

- **Given** `content/help/reference/monster-json-schema.md` is loaded via `lib/help/registry.ts`
- **When** its frontmatter and rendered Markdown headings are inspected
- **Then** the article passes `HelpArticleMetaSchema` with `slug: "reference/monster-json-schema"`, `roles: ["dm", "admin"]`, `kind: "quick-ref"`, `order: 2`, and `routes: ["/monsters", "/monsters/import"]`
- **And** `anchors` defines `schema` and `legendary-and-lair` (each with `title` and `tip` <= 260 chars) matching rendered heading IDs in the body.

#### Scenario: Monster JSON schema article documents verified upload shapes, limits, and fields

- **Given** the Markdown body of `content/help/reference/monster-json-schema.md`
- **When** checked against `app/api/monsters/upload/route.ts`, `lib/validation/monsterUploadSchema.ts`, `lib/validation/monsterUploadMetadata.ts`, and `lib/constants.ts`
- **Then** the article accurately documents top-level `[...]` and `{ "monsters": [...] }` shapes, the 5 MB upload limit, all 13 canonical damage types, senses and condition immunities format, `name|source` duplicate skipping and batch rollback behavior, and Legendary/Lair action JSON fields.

### Requirement: Topic Registry Synchronization and Independent Content Integrity

The generated registry `lib/help/topics.ts` MUST stay synchronized with `content/help/**/*.md` via `node scripts/generate-help-topics.js`, all authored articles MUST pass `tests/unit/help/contentIntegrity.test.ts` independently, and `lib/help/routeContext.ts` MUST resolve the new guides on their declared routes.

#### Scenario: Regenerated topics registry matches all articles and anchor tips on disk

- **Given** the five new articles exist under `content/help/dm/` and `content/help/reference/`
- **When** `node scripts/generate-help-topics.js` is executed and `tests/unit/help/topics.test.ts` runs
- **Then** `HELP_TOPIC_IDS` and `HELP_TIPS` in `lib/help/topics.ts` match every article slug, title, summary, and anchor tip on disk with zero drift.

#### Scenario: Content integrity suite passes independently without external phase articles

- **Given** only `shared/help-system-overview` and the five new articles exist in `content/help/`
- **When** `tests/unit/help/contentIntegrity.test.ts` runs
- **Then** all frontmatter, `related`, internal `/help/` link, `app/` route, voice (no emoji and no `!` outside callout markers), and uniqueness checks pass with zero violations.

#### Scenario: Route context resolves combat and monster guides for their target routes

- **Given** the five new articles are loaded by `lib/help/registry.ts`
- **When** `resolveContextualHelp` in `lib/help/routeContext.ts` is queried for `/combat`, `/campaigns/abc/combat`, `/monsters`, and `/monsters/import` with DM role
- **Then** `/combat` and `/campaigns/abc/combat` return the DM combat guides, and `/monsters` and `/monsters/import` return `reference/monster-json-schema`.

### Requirement: Sanitized HTML Rendering Security

Rendered help articles MUST pass through `lib/help/render.ts` sanitization without producing disallowed HTML tags, inline event handlers, or unsafe link schemes. Voice hygiene and independent link/route integrity are covered by existing functional validation (See functional scenario: `Content integrity suite passes independently without external phase articles`).

#### Scenario: All authored help articles render cleanly through the sanitized HTML pipeline without raw HTML leakage

- **Given** all five newly authored Markdown articles in `content/help/dm/` and `content/help/reference/`
- **When** each article body is rendered through `renderHelpMarkdown` in `lib/help/render.ts`
- **Then** the rendered HTML contains no `<script`, `<iframe`, `<style`, or `on*=` event-handler attributes, and every `<a href>` resolves to a safe `/help/` path, fragment `#`, `https:`, or `mailto:` URL.
