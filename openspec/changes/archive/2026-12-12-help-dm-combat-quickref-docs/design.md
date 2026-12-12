Only record what `openspec/changes/help-dm-combat-quickref-docs/proposal.md` does not already say; see proposal for high-level goals, non-goals, and open questions.

## Context

- Relevant architecture / dependencies / interfaces touched:
  - Content files under `content/help/dm/` and `content/help/reference/` are loaded at build/test time by `lib/help/registry.ts` using `gray-matter` and validated against `HelpArticleMetaSchema` in `lib/help/schema.ts`.
  - Markdown rendering runs through `lib/help/render.ts` (`remark-parse`, `remark-gfm`, `remarkKbd`, `remark-rehype`, `rehype-sanitize`, `rehypeHelp`, `rehype-stringify`), which generates heading IDs via `slugify` (lowercase alphanumeric and hyphens) and supports `<kbd>` tags and `[!NOTE]` / `[!TIP]` / `[!WARNING]` callouts.
  - Client-safe topic IDs and inline `HelpTip` copy are generated into `lib/help/topics.ts` by `node scripts/generate-help-topics.js` and verified by `tests/unit/help/topics.test.ts`.
  - Contextual help matching uses `lib/help/routeContext.ts` against `routes` declared in frontmatter, validated against real `app/` routes by `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/integrityRules.ts`.
  - Inline `<HelpTip>` components (`lib/components/help/HelpTip.tsx`) consume `HELP_TIPS[topicId].anchors[anchor]` and call `openHelp(topicId, anchor)` to jump to the matching heading ID in `HelpDrawer` or `/help/[...slug]`.

## Goals / Non-Goals

- See proposal for scope and non-goals.
- Technical goal: guarantee 1:1 alignment between frontmatter `anchors` keys, rendered Markdown heading IDs (`slugify`), and the `#905` `HelpTip` placement matrix while keeping `content/help/` independently valid before `#903`, `#906`, and `#907` merge.
- Technical non-goal: no runtime code changes to `lib/help/registry.ts`, `lib/help/render.ts`, `lib/help/routeContext.ts`, or `lib/components/help/`.

## Decisions

### Decision 1: Three DM Combat Guides with Reserved Category Order (`7`–`9`)

- Chosen: Author `content/help/dm/combat-setup-and-initiative.md` (`order: 7`), `content/help/dm/combat-hp-damage-and-concentration.md` (`order: 8`), and `content/help/dm/combat-conditions-deathsaves-lair.md` (`order: 9`), all with `roles: [dm]`, `kind: workflow`, and `routes: ["/combat", "/campaigns/*/combat"]`.
- Alternatives considered: Starting `order` at `1`–`3` (rejected because `#903` owns the six earlier `dm/` workflow guides and would collide in `checkUniqueness`); combining all combat mechanics into a single long article (rejected because `#904`, `#905`, and `docs/help-platform-plan.md` split combat into three task-focused guides for mid-session scannability).
- Rationale and trade-offs: Reserving `7`–`9` keeps `#903` and `#904` merge-order-independent and preserves the intended sidebar order in `/help`.
- Proposal element addressed: DM Combat Mastery guides (`dm/combat-setup-and-initiative.md`, `dm/combat-hp-damage-and-concentration.md`, `dm/combat-conditions-deathsaves-lair.md`).
- Requirements and testability:
  - Functional: Verified against `lib/combat/*`, `lib/utils/combat.ts`, `lib/constants.ts`, `lib/components/ActiveCombatView.tsx`, `lib/components/CombatantCard.tsx`, `lib/components/CombatSetupView.tsx`, `lib/components/InitiativeEntry.tsx`, `lib/components/combatant-card/*`, `lib/components/LairActionsSlot.tsx`, `lib/components/LegendaryActionsPanel.tsx`, and `lib/components/TargetActionModal.tsx`. Spec scenarios: `Setup and initiative article exists with valid metadata and anchors`, `Setup and initiative article documents verified combat setup and sort mechanics`, `HP, damage, and concentration article exists with valid metadata and anchors`, `HP, damage, and concentration article documents verified damage and concentration rules`, `Conditions, death saves, and lair article exists with valid metadata and anchors`, `Conditions, death saves, and lair article documents verified tactical mechanics`.
  - Non-functional: Voice rules (no emoji, no `!` outside callout markers) and sanitized HTML rendering verified in `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/dmCombatQuickrefDocs.test.ts`. Spec scenario: `All authored help articles render cleanly through the sanitized HTML pipeline without raw HTML leakage`.

### Decision 2: Two Scannable Quick-Reference Cheat Sheets under `content/help/reference/`

- Chosen: Author `content/help/reference/keyboard-shortcuts.md` (`order: 1`, `kind: quick-ref`, `roles: [dm, player, shared]`, `routes: ["/combat", "/campaigns/*/combat", "/help"]`) and `content/help/reference/monster-json-schema.md` (`order: 2`, `kind: quick-ref`, `roles: [dm, admin]`, `routes: ["/monsters", "/monsters/import"]`).
- Alternatives considered: Placing both under `dm/` (rejected because keyboard shortcuts apply across Combat, Chat, Modals, and Help for all users, and `docs/help-platform-plan.md` places both under `reference/`).
- Rationale and trade-offs: Separating `reference/` quick-refs keeps scannable tables easy to find from both `/help` and `HelpDrawer` search while surfacing `monster-json-schema` directly on `/monsters` and `/monsters/import`.
- Proposal element addressed: Quick-reference cheat sheets (`reference/keyboard-shortcuts.md`, `reference/monster-json-schema.md`).
- Requirements and testability:
  - Functional: Keyboard shortcuts verified against `lib/components/combatant-card/HpControls.tsx`, `lib/components/help/shortcuts.ts`, `lib/components/CampaignChat/`, and modal focus-trap/Escape handlers; Monster JSON schema verified against `app/api/monsters/upload/route.ts`, `lib/validation/monsterUploadSchema.ts`, `lib/validation/monsterUploadMetadata.ts`, and `lib/constants.ts`. Spec scenarios: `Keyboard shortcuts article exists with valid metadata and anchors`, `Keyboard shortcuts article covers Combat, Chat, Modals, and Help shortcuts`, `Monster JSON schema article exists with valid metadata and anchors`, `Monster JSON schema article documents verified upload shapes, limits, and fields`.
  - Non-functional: `<kbd>` inline formatting renders safely through `remarkKbd` and `rehype-sanitize`. Spec scenario: `All authored help articles render cleanly through the sanitized HTML pipeline without raw HTML leakage`.

### Decision 3: `#905`-Aligned Frontmatter Anchors with Matching Body Heading IDs

- Chosen: Declare exact frontmatter `anchors` keys matching `#905`'s placement matrix and pair every key with a Markdown `##` heading whose `slugify` output equals the key:
  - `dm/combat-setup-and-initiative`: `quick-entry-merge` (`## Quick Entry Merge`), `standalone-vs-campaign` (`## Standalone vs Campaign`)
  - `dm/combat-hp-damage-and-concentration`: `hp-shortcuts` (`## HP Shortcuts`), `damage-effects` (`## Damage Effects`), `concentration` (`## Concentration`)
  - `dm/combat-conditions-deathsaves-lair`: `condition-expiry` (`## Condition Expiry`), `death-saves` (`## Death Saves`), `lair-and-legendary` (`## Lair and Legendary`)
  - `reference/keyboard-shortcuts`: `combat-shortcuts` (`## Combat Shortcuts`), `global-and-chat-shortcuts` (`## Global and Chat Shortcuts`)
  - `reference/monster-json-schema`: `schema` (`## Schema`), `legendary-and-lair` (`## Legendary and Lair`)
- Alternatives considered: Declaring frontmatter anchors without matching headings (rejected because `HelpReader` and `/help/[...slug]#anchor` rely on rendered `id="..."` attributes on headings to scroll to the section).
- Rationale and trade-offs: Enforcing heading-to-anchor parity guarantees both `HelpTip` popover copy and deep-link scroll targets work immediately when `#905` wires `<HelpTip>`.
- Proposal element addressed: `#905`-ready deep-link anchors.
- Requirements and testability:
  - Functional: Unit test asserts every declared anchor key exists in `renderHelpMarkdown(article.body).headings` and has a `tip` <= 260 characters. Spec scenarios: `Setup and initiative article exists with valid metadata and anchors`, `HP, damage, and concentration article exists with valid metadata and anchors`, `Conditions, death saves, and lair article exists with valid metadata and anchors`, `Keyboard shortcuts article exists with valid metadata and anchors`, `Monster JSON schema article exists with valid metadata and anchors`.

### Decision 4: Regenerate `lib/help/topics.ts` and Enforce Independent Integrity

- Chosen: Run `node scripts/generate-help-topics.js` to update `lib/help/topics.ts`, keep `related` and internal `/help/` links strictly within the five new articles plus `shared/help-system-overview`, and add `tests/unit/help/dmCombatQuickrefDocs.test.ts` to test topic/anchor contracts and route context resolution.
- Alternatives considered: Hand-editing `lib/help/topics.ts` (rejected — file header explicitly prohibits manual edits and `topics.test.ts` enforces exact parity with disk); pre-linking to `#903`/`#906` slugs (rejected — fails `checkRelated` and `checkInternalLinks` until those PRs merge).
- Rationale and trade-offs: Keeps the PR self-contained and green on `main` while giving `#905` full TypeScript type safety (`HelpTopicId`, `HelpAnchorId<T>`).
- Proposal element addressed: Regenerated `lib/help/topics.ts` and independent `contentIntegrity.test.ts` pass.
- Requirements and testability:
  - Functional: Verified by `tests/unit/help/topics.test.ts`, `tests/unit/help/contentIntegrity.test.ts`, and `tests/unit/help/dmCombatQuickrefDocs.test.ts`. Spec scenarios: `Regenerated topics registry matches all articles and anchor tips on disk`, `Content integrity suite passes independently without external phase articles`, `Route context resolves combat and monster guides for their target routes`.

## Risks / Trade-offs

- See proposal for content and anchor drift risks.
- Technical risk: Markdown code blocks or prose in `monster-json-schema.md` containing `!` (e.g., negated expressions) or pictographic symbols (e.g., lightning or skull icons) will fail `checkVoice` in `tests/unit/help/integrityRules.ts` because `checkVoice` scans raw `body` text. Mitigation: Use plain English prose and valid JSON examples with no `!` or emoji characters; run `tests/unit/help/contentIntegrity.test.ts` after every edit.

## Rollback / Mitigation

- Trigger: Broken build, failing `contentIntegrity.test.ts` or `topics.test.ts`, or inaccurate combat rule discovered post-merge.
- Steps: Revert the merge commit via `git revert <sha>` (removes the five Markdown files, test file, and restores `lib/help/topics.ts` to its prior generated state). No database or schema migration is involved.
- Verification after rollback: Run `npm run test:unit -- tests/unit/help/`, `npm run typecheck`, and `npm run lint`.

## Operational Blocking Policy

- If CI checks (including quality gates, lint, typecheck, unit/integration tests, build, and coverage) fail: Block merge; diagnose and fix root cause on the branch without waiving, skipping, or lowering any check.
- If security checks (e.g., CodeQL, Codacy, Semgrep, sanitization checks) fail: Block merge immediately; resolve the finding before re-running CI.
- If required reviews are blocked/stale: Address all review threads with concrete commits and re-request review; do not merge with any unresolved thread or use `--admin`.
- Escalation path and timeout: At most two automated fix iterations per failure class; if still failing or if a gate appears misconfigured, pause and escalate to the maintainer on the PR/issue.

## Open Questions

- See proposal (no unresolved technical ambiguity exists).

## Traceability

| Proposal Element | Design Decision | Spec Requirement | Spec Scenario(s) | Tasks | Test Cases |
| --- | --- | --- | --- | --- | --- |
| `content/help/dm/combat-setup-and-initiative.md` | Decision 1, Decision 3 | `DM Combat Setup and Initiative Guide` | `Setup and initiative article exists with valid metadata and anchors`; `Setup and initiative article documents verified combat setup and sort mechanics` | `T1`, `T2` | `TC-1`, `TC-2` |
| `content/help/dm/combat-hp-damage-and-concentration.md` | Decision 1, Decision 3 | `DM Combat HP, Damage, and Concentration Guide` | `HP, damage, and concentration article exists with valid metadata and anchors`; `HP, damage, and concentration article documents verified damage and concentration rules` | `T1`, `T3` | `TC-3`, `TC-4` |
| `content/help/dm/combat-conditions-deathsaves-lair.md` | Decision 1, Decision 3 | `DM Combat Conditions, Death Saves, Lair, and Legendary Guide` | `Conditions, death saves, and lair article exists with valid metadata and anchors`; `Conditions, death saves, and lair article documents verified tactical mechanics` | `T1`, `T4` | `TC-5`, `TC-6` |
| `content/help/reference/keyboard-shortcuts.md` | Decision 2, Decision 3 | `Keyboard Shortcuts Quick-Reference Cheat Sheet` | `Keyboard shortcuts article exists with valid metadata and anchors`; `Keyboard shortcuts article covers Combat, Chat, Modals, and Help shortcuts` | `T1`, `T5` | `TC-7`, `TC-8` |
| `content/help/reference/monster-json-schema.md` | Decision 2, Decision 3 | `Monster JSON Schema Quick-Reference Cheat Sheet` | `Monster JSON schema article exists with valid metadata and anchors`; `Monster JSON schema article documents verified upload shapes, limits, and fields` | `T1`, `T6` | `TC-9`, `TC-10` |
| Regenerated `lib/help/topics.ts` and independent `contentIntegrity.test.ts` | Decision 4 | `Topic Registry Synchronization and Independent Content Integrity` | `Regenerated topics registry matches all articles and anchor tips on disk`; `Content integrity suite passes independently without external phase articles`; `Route context resolves combat and monster guides for their target routes` | `T1`, `T7`, `T8` | `TC-11`, `TC-12`, `TC-13` |
| Sanitized HTML rendering (NFAC) | Decision 1, Decision 2 | `Sanitized HTML Rendering Security` | `All authored help articles render cleanly through the sanitized HTML pipeline without raw HTML leakage` | `T1`, `T8` | `TC-14` |
