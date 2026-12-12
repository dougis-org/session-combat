## GitHub Issues

- #905 (Part of #896; blocked by #901, #902, #903, and #904)

## Why

- Problem statement: The inline `HelpTip` primitive (#901) and contextual `HelpDrawer` (#902) are now in place, and DM workflow and combat guides are being authored (#903, #904), but none of the high-friction DM surfaces wire `HelpTip` triggers to those guides. DMs still hit undocumented mechanics mid-session (Quick Entry merge behavior, `Enter` vs `Shift+Enter` HP shortcuts, Temp HP non-stacking, coupled Damage Type dropdown for custom effects, Concentration hidden inside the `i` Detail Panel, round-wrap condition expiry and Banished exclusion, manual crit death-save failures, Lair Init 20 tie-break and Legendary auto-reset, active chapter toggles, `Force end (recovery)`, `Push to players`, Prompt Builder copy-to-AI workflow, and JSON Legendary/Lair authoring).
- Why now / impact: Wiring lightweight `HelpTip` triggers directly beside these 15 high-friction DM controls completes Phase 3 (Core DM Documentation & Contextual Integration) and surfaces just-in-time answers without pulling the DM out of combat or prep.
- Current vs desired behavior: Today these 14 DM surface component files (15 including `GuideSectionBlock.tsx`) render no inline help triggers. Desired: each target surface renders a visually subordinate `HelpTip` trigger bound to a compile-time checked `HelpTopicId` and `HelpAnchorId<T>` from `lib/help/topics.ts` with a stable `tipId`, opening an accessible Radix popover with frontmatter copy and a "Read more" deep link into `HelpDrawer`, while respecting `preferences.help.showInlineHints` and per-tip dismissal.
- Constraints, assumptions, edge cases:
  - Assumes #903 (`content/help/dm/` workflow guides) and #904 (`content/help/dm/` combat guides and `content/help/reference/monster-json-schema.md`) are merged and `lib/help/topics.ts` is regenerated before apply starts. Apply halts if either is unmerged.
  - `HelpTip` currently calls `useHelp()`, which throws outside `HelpProvider`. Target DM components have ~29 existing isolated unit test suites that render without `HelpProvider`. Adding `useOptionalHelp()` in `lib/components/help/helpContext.ts` so `HelpTip` renders `null` when no `HelpProvider` is mounted keeps isolated tests passing without weakening `useHelp()` for `HelpDrawer`.
  - Repeated controls (`CombatantCard`, `GuideSectionBlock`, `CampaignEditor` chapter rows) must avoid visual clutter: place tips once per logical section (e.g., `Current Chapter` header in `CampaignEditor`, first pushable section in `ChapterGuide`) and keep `HelpTip` compact (`h-5 w-5`) with dismissible `tipId`s on per-card controls (`HpControls`, `CombatantCardHeader`, `DamageEffectsPanel`).
  - Tips must never introduce modal dialogs, extra network requests, or layout regressions in dense combat cards.

## Scope

### In Scope

- Combat Setup (`lib/components/CombatSetupView.tsx`): `HelpTip` triggers for Quick Entry merge behavior and Standalone vs Campaign encounter list scope.
- Active Combat:
  - `lib/components/combatant-card/HpControls.tsx`: `Enter` / `Shift+Enter` shortcuts, Temp HP non-stacking, and untyped vs typed damage.
  - `lib/components/combatant-card/DamageEffectsPanel.tsx`: coupled Damage Type dropdown requirement for custom effects (inside the expanded effects panel next to the `Custom:` row).
  - `lib/components/combatant-card/CombatantCardHeader.tsx` (rendered by `lib/components/CombatantCard.tsx`) and `lib/components/CombatantDetailPanel.tsx`: discoverability note next to the `i` detail button for Concentration tracking, plus Concentration / CON Save DC guidance in the Detail Panel.
  - `lib/components/combatant-card/ConditionFormModal.tsx`: round-wrap duration decrement and Banished (`removedFromPlay`) exclusion.
  - `lib/components/DeathSaveTracker.tsx`: manual second failure for melee crits on unconscious PCs.
  - `lib/components/LairActionsSlot.tsx` and `lib/components/LegendaryActionsPanel.tsx`: Initiative 20 tie-break and auto-reset on own turn.
- Campaign Prep:
  - `app/campaigns/CampaignEditor.tsx`: Active chapter toggle explanation on the `Current Chapter` header.
  - `lib/components/SessionControl.tsx`: `Force end (recovery)` explanation beside the recovery button.
  - `lib/components/ChapterGuide/ChapterGuide.tsx` and `lib/components/ChapterGuide/GuideSectionBlock.tsx`: `Push to players` scene delivery explanation rendered once on the first pushable section.
  - `app/campaigns/[id]/prompts/page.tsx`: Prompt Builder copy-to-AI to Content Library workflow.
  - `app/monsters/ImportMonstersModal.tsx`: JSON Legendary and Lair actions authoring note.
- Provider-absence resilience in `lib/components/help/helpContext.ts` (`useOptionalHelp`) and `lib/components/help/HelpTip.tsx`.
- Unit tests verifying popover rendering, `showInlineHints` gating, per-tip dismissal, and `HelpDrawer` deep-linking across all wired DM surfaces.

### Out of Scope (non-goals)

- Authoring or editing Markdown documentation under `content/help/` (#903, #904).
- Onboarding checklists and guided empty states (#908).
- Player-facing inline tips or troubleshooting FAQ content (#906, #907).
- Changes to `HelpDrawer`, `HelpProvider`, preference schema, or `/profile` settings (#901, #902).
- Changes to combat math, session lifecycle, or campaign persistence logic.

## What Changes

- Add `useOptionalHelp()` to `lib/components/help/helpContext.ts` and use it in `lib/components/help/HelpTip.tsx` so `HelpTip` renders nothing when no `HelpProvider` is mounted.
- Wire 15 dismissible `<HelpTip topicId=... anchor=... tipId=... />` triggers across the high-friction DM surfaces listed in Scope.
- Add unit tests covering every wired surface (popover open with frontmatter copy, "Read more" drawer deep-link with expected `(topicId, anchor)`, `showInlineHints: false` suppression, and dense combat card layout stability).

### Capabilities

- New Capabilities: `dm-inline-help-tips`
- Modified Capabilities: `inline-help-primitives` (additive delta under `## ADDED Requirements`; adds graceful `null` render when `HelpTip` is mounted outside `HelpProvider`; existing requirements unchanged).

## Risks

- Anchor ID drift between this proposal and #903/#904 frontmatter / `npm run typecheck` fails at apply time / mitigation: verify exact `HelpTopicId` and `HelpAnchorId<T>` names in generated `lib/help/topics.ts` at apply start and update anchor constants in one typed placement map before wiring components.
- Dense combat card crowding on narrow viewports / header row wraps awkwardly / mitigation: keep `HelpTip` visually subordinate (`h-5 w-5`), place custom-effects tip inside the collapsible panel, and give every tip a `tipId` so DMs can dismiss individual tips or disable all hints.
- Existing isolated unit tests failing due to missing `HelpProvider` / 29 test suites break / mitigation: add `useOptionalHelp()` so `HelpTip` renders `null` when no provider is present, while new wiring tests explicitly mount `HelpContext.Provider`.

## Open Questions

- Exact anchor ID strings exported in `lib/help/topics.ts` by #903 and #904 (needed from: #903 and #904 PRs; blocker for apply: yes, resolved by merge order at apply start, not by a human decision). No other unresolved ambiguity exists.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
