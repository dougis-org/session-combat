## GitHub Issues

#904
#896

## Why

- Problem statement: Session Combat's Combat Tracker and Monster JSON importer contain dense, non-obvious D&D 5e automation rules (Quick Entry merging, initiative tie-break sorting, typed damage priority, non-stacking Temp HP, coupled Damage Type dropdown for custom effects, Detail Panel Concentration tracking, round-wrap condition expiry, Banished `removedFromPlay` exclusion, player Death Save automation, Lair/Legendary action resets, keyboard shortcuts, and JSON upload schema/dedupe rules) that have no user-facing documentation in `content/help/`.
- Why now / impact: Phase 1 (`#897`, `#898`) and Phase 2 (`#899`–`#902`) help infrastructure are live on `main`. Authoring the DM Combat Mastery and Quick-Reference guides unblocks `#905` (inline `HelpTip` wiring on combat and monster import screens) and gives DMs accurate, searchable mid-session reference directly inside `HelpDrawer` and `/help`.
- Current vs desired behavior: Currently `content/help/` contains only `content/help/shared/help-system-overview.md`, and `lib/help/topics.ts` exports only that single topic ID. After this change, five code-verified Markdown articles exist under `content/help/dm/` and `content/help/reference/`, `lib/help/topics.ts` is regenerated to export all topic IDs and anchor tips, and `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts` pass independently.
- Constraints, assumptions, edge cases:
  - Must pass `tests/unit/help/contentIntegrity.test.ts` independently without assuming `#903`, `#906`, or `#907` are merged; `related` and internal `/help/` links may only reference slugs in this change or `shared/help-system-overview`.
  - Voice rules in `tests/unit/help/integrityRules.ts` forbid all Unicode pictographic emojis (including literal lightning or skull icons) and all exclamation marks outside `[!NOTE]` / `[!TIP]` / `[!WARNING]` callout markers across titles, summaries, bodies, and anchor tips.
  - Category `order` values in `dm/` use `7`, `8`, `9` to avoid colliding with `#903`'s six earlier DM workflow guides (`1`–`6`), while `reference/` uses `1`, `2`.
  - Every `anchors` key declared in frontmatter must also have a matching heading slug in the article body (per `lib/help/render.ts` `slugify`) and stay within the 260-character `tip` schema limit.
  - All documented mechanics must be verified directly against `lib/combat/*`, `lib/utils/combat.ts`, `lib/constants.ts`, `lib/components/ActiveCombatView.tsx`, `lib/components/CombatantCard.tsx`, `lib/components/CombatSetupView.tsx`, `lib/components/InitiativeEntry.tsx`, `lib/components/combatant-card/*`, `lib/components/LairActionsSlot.tsx`, `lib/components/LegendaryActionsPanel.tsx`, `lib/components/TargetActionModal.tsx`, `lib/components/help/shortcuts.ts`, and `app/api/monsters/upload/route.ts` / `lib/validation/monsterUploadSchema.ts`.

## Scope

### In Scope

- Author five code-verified help articles with valid frontmatter, GFM tables, and `#905`-ready deep-link `anchors`:
  - `content/help/dm/combat-setup-and-initiative.md`
  - `content/help/dm/combat-hp-damage-and-concentration.md`
  - `content/help/dm/combat-conditions-deathsaves-lair.md`
  - `content/help/reference/keyboard-shortcuts.md`
  - `content/help/reference/monster-json-schema.md`
- Regenerate `lib/help/topics.ts` via `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` include all new articles and anchor tips.
- Add targeted unit tests verifying the new articles' registration, `#905` anchor presence/heading resolution, route context matching, and `HELP_TIPS` synchronization alongside existing `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts`.

### Out of Scope (non-goals)

- Wiring `<HelpTip>` UI components into combat or monster-import React components (tracked in `#905`).
- Modifying combat mechanics, keyboard shortcut handlers, or monster upload validation logic.
- Authoring non-combat DM workflow guides (`#903`), Player/Shared guides (`#906`), Troubleshooting/FAQ articles (`#907`), or onboarding checklists (`#908`).
- Changing `lib/help/schema.ts`, `lib/help/render.ts`, or `tests/unit/help/integrityRules.ts`.

## What Changes

### Capabilities

#### New Capabilities

- `help-dm-combat-quickref-docs`: Authored DM Combat Mastery guides (`dm/combat-setup-and-initiative`, `dm/combat-hp-damage-and-concentration`, `dm/combat-conditions-deathsaves-lair`) and Quick-Reference cheat sheets (`reference/keyboard-shortcuts`, `reference/monster-json-schema`), with `#905`-aligned frontmatter anchors and regenerated `lib/help/topics.ts`.

#### Modified Capabilities

- None.

### Summary of Changes

- Add `content/help/dm/combat-setup-and-initiative.md` (`order: 7`, `kind: workflow`, `roles: [dm]`, `routes: ["/combat", "/campaigns/*/combat"]`) covering standalone vs campaign combat, party/encounter filtering, Quick Entry merge behavior, Initiative wizard modes and batch monster roll, deterministic sort tie-break order, and mid-combat additions/auto-renumbering.
- Add `content/help/dm/combat-hp-damage-and-concentration.md` (`order: 8`, `kind: workflow`, `roles: [dm]`, `routes: ["/combat", "/campaigns/*/combat"]`) covering Damage/Heal/Temp HP controls and keyboard shortcuts, 5e non-stacking Temp HP, Undo HP stack, typed damage resolution priority and untyped bypass, 7 preset and custom Temporary Damage Effects (coupled damage-type dropdown), and Detail Panel Concentration tracking with automatic CON Save DC banner.
- Add `content/help/dm/combat-conditions-deathsaves-lair.md` (`order: 9`, `kind: workflow`, `roles: [dm]`, `routes: ["/combat", "/campaigns/*/combat"]`) covering condition catalog/custom durations, round-wrap expiry timing, Banished (`removedFromPlay`) exclusion, Targeting chips and `TargetActionModal`, Player Death Saves (Nat 20, Nat 1, instant death at `>= maxHp`, manual crit failure toggle), Lair Actions, Legendary Actions, Restart Round, and Auto-End Combat prompts.
- Add `content/help/reference/keyboard-shortcuts.md` (`order: 1`, `kind: quick-ref`, `roles: [dm, player, shared]`, `routes: ["/combat", "/campaigns/*/combat", "/help"]`) providing a scannable keyboard shortcut reference across Combat, Chat, Modals, and Help.
- Add `content/help/reference/monster-json-schema.md` (`order: 2`, `kind: quick-ref`, `roles: [dm, admin]`, `routes: ["/monsters", "/monsters/import"]`) documenting the JSON Monster Upload shapes, 5 MB limit, 13 canonical damage types, senses/conditions format, `name|source` duplicate skipping and rollback, and Legendary/Lair action fields.
- Regenerate `lib/help/topics.ts` via `node scripts/generate-help-topics.js`.
- Add unit tests in `tests/unit/help/dmCombatQuickrefDocs.test.ts` verifying required slugs, anchors, heading IDs, route context resolution, and topic registry sync.

## Risks

- Risk / impact / mitigation:
  - Voice-rule violation (accidental emoji such as a lightning icon or exclamation mark in prose/code) fails `contentIntegrity.test.ts` -> Use plain text labels (e.g., "lightning badge") and no exclamation marks outside callout markers; verify via unit test run.
  - Anchor ID drift between `#904` articles and `#905` `HelpTip` placement matrix breaks future inline wiring -> Lock exact slug and anchor IDs in `specs/help-dm-combat-quickref-docs/spec.md` and assert them in `tests/unit/help/dmCombatQuickrefDocs.test.ts`.
  - Documenting inaccurate combat behavior misleads DMs mid-session -> Verify every rule against source modules (`lib/combat/*`, `lib/utils/combat.ts`, `lib/components/*`, `lib/validation/monsterUploadSchema.ts`) during authoring and review.
  - `dm/` category `order` collision with parallel `#903` work -> Reserve `dm/` orders `7`–`9` for combat guides (`1`–`6` for `#903`).
  - Stale `lib/help/topics.ts` fails `tests/unit/help/topics.test.ts` -> Regenerate with `node scripts/generate-help-topics.js` and verify zero drift in unit tests.

## Open Questions

- No unresolved ambiguity exists. All target file paths, anchor IDs, validation rules, and combat mechanics are confirmed from `#904`, `#905`, `docs/help-platform-plan.md`, and the live codebase on `main`.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
