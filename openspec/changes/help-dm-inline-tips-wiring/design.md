Only record what the proposal does not already say; write "see proposal" for goals, non-goals, risks or questions it covers.

## Context

- `lib/components/help/HelpTip.tsx` (#901) renders a Radix `Popover` (`h-5 w-5 rounded-full border border-gray-600 text-xs text-gray-400`) backed by `HELP_TIPS` in `lib/help/topics.ts` (compile-time `HelpTopicId` and `HelpAnchorId<T>`). It reads `useHelpHints()` (which falls back safely outside `PreferencesProvider`) and `useHelp()` (which throws outside `HelpProvider`).
- Target DM components live in `lib/components/`, `lib/components/combatant-card/`, `lib/components/ChapterGuide/`, `app/campaigns/`, `app/campaigns/[id]/prompts/`, and `app/monsters/`, and are covered by ~29 isolated unit test files that mount them without `HelpProvider`.
- Expected article slugs from #903 and #904: `dm/combat-setup-and-initiative`, `dm/combat-hp-damage-and-concentration`, `dm/combat-conditions-deathsaves-lair`, `dm/campaigns-and-parties`, `dm/running-live-sessions`, `dm/prompts-library-and-guide`, and `reference/monster-json-schema` (or `dm/monsters-and-encounters`). Exact anchor IDs are confirmed from generated `lib/help/topics.ts` at apply start.

## Goals / Non-Goals

- Technical goals beyond the proposal:
  - Keep all 15 `(topicId, anchor, tipId)` bindings in one compile-time checked module so anchor verification against `lib/help/topics.ts` happens in a single place.
  - Keep existing isolated component unit tests green without forcing unrelated tests to wrap in `HelpProvider`.
  - Guarantee at most one `HelpTip` per logical repeating section (`CampaignEditor` chapters, `ChapterGuide` pushable sections) and zero extra footprint when collapsible panels (`DamageEffectsPanel`) are closed.
- Non-goals: see proposal.

## Decisions

### Decision 1: Provider-absence resilience via `useOptionalHelp()`

- Chosen: export `useOptionalHelp(): HelpContextValue | null` (returning `useContext(HelpContext)`) from `lib/components/help/helpContext.ts` and use it inside `HelpTip.tsx`, returning `null` when no `HelpProvider` is mounted. Keep `useHelp()` throwing for strict consumers (`HelpDrawer`).
- Alternatives considered: wrapping all 29 existing DM component unit test suites in `HelpProvider` or mocking `helpContext` in each file. Rejected due to high unrelated test churn and ongoing friction for future isolated component tests.
- Trade-offs: a misplaced `HelpTip` outside `HelpProvider` silently renders nothing instead of throwing; mitigated by app-wide `HelpProvider` in root layout and explicit `HelpContext.Provider` mounting in all #905 wiring tests.
- Proposal element addressed: Provider-absence resilience in `helpContext.ts` and `HelpTip.tsx`.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional — `inline-help-primitives` scenario `HelpTip outside HelpProvider renders nothing`; verified by rendering `<HelpTip>` with no `HelpProvider` and asserting no throw and no trigger button.

### Decision 2: Centralized compile-time tip registry (`lib/components/help/dmTips.ts`)

- Chosen: create `lib/components/help/dmTips.ts` exporting a `defineTip<T extends HelpTopicId>(props: HelpTipProps<T>)` helper and a `DM_HELP_TIPS` const map of all 15 placements:
  1. `combatQuickEntry` (`tipId: 'dm.combat.quick-entry'`) -> `dm/combat-setup-and-initiative`
  2. `combatEncounterScope` (`tipId: 'dm.combat.encounter-scope'`) -> `dm/combat-setup-and-initiative`
  3. `combatHpControls` (`tipId: 'dm.combat.hp-controls'`) -> `dm/combat-hp-damage-and-concentration`
  4. `combatDamageEffects` (`tipId: 'dm.combat.damage-effects'`) -> `dm/combat-hp-damage-and-concentration`
  5. `combatDetailConcentration` (`tipId: 'dm.combat.detail-concentration'`) -> `dm/combat-hp-damage-and-concentration`
  6. `combatConcentrationPanel` (`tipId: 'dm.combat.concentration-panel'`) -> `dm/combat-hp-damage-and-concentration`
  7. `combatConditions` (`tipId: 'dm.combat.conditions'`) -> `dm/combat-conditions-deathsaves-lair`
  8. `combatDeathSaves` (`tipId: 'dm.combat.death-saves'`) -> `dm/combat-conditions-deathsaves-lair`
  9. `combatLairActions` (`tipId: 'dm.combat.lair-actions'`) -> `dm/combat-conditions-deathsaves-lair`
  10. `combatLegendaryActions` (`tipId: 'dm.combat.legendary-actions'`) -> `dm/combat-conditions-deathsaves-lair`
  11. `campaignActiveChapter` (`tipId: 'dm.campaign.active-chapter'`) -> `dm/campaigns-and-parties`
  12. `sessionForceEnd` (`tipId: 'dm.session.force-end'`) -> `dm/running-live-sessions`
  13. `guidePushToPlayers` (`tipId: 'dm.guide.push-to-players'`) -> `dm/prompts-library-and-guide`
  14. `promptsWorkflow` (`tipId: 'dm.prompts.workflow'`) -> `dm/prompts-library-and-guide`
  15. `monstersJsonLairLegendary` (`tipId: 'dm.monsters.json-legendary-lair'`) -> `reference/monster-json-schema`
  Every `tipId` is unique and conforms to `HELP_TIP_ID_PATTERN` (`/^[A-Za-z0-9][A-Za-z0-9:_./#-]{0,79}$/`).
- Alternatives considered: inline string literals in each of the 14 component files. Rejected because anchor reconciliation after #903/#904 would scatter edits across 14 files and make uniqueness/pattern checks harder to test.
- Proposal element addressed: Compile-time `HelpTopicId` / `HelpAnchorId<T>` binding and stable `tipId` assignment.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional & type-safety — `dm-inline-help-tips` scenarios `All DM tip bindings are valid and unique` and `Wired tips respect inline hints preference`; verified by unit tests validating `DM_HELP_TIPS` against `HELP_TIPS` and `HELP_TIP_ID_PATTERN` plus `npm run typecheck`.

### Decision 3: Combat Setup and Active Combat placement (subordinate, dense-card safe)

- Chosen: embed `<HelpTip {...DM_HELP_TIPS.<key>} />` directly at each friction point without altering existing button handlers, `data-testid` attributes, or card flex structure:
  - `lib/components/CombatSetupView.tsx`: inline beside `"Select Encounter (Optional)"` label (`combatEncounterScope`) and beside `"Quick Entry"` `<h3>` (`combatQuickEntry`).
  - `lib/components/combatant-card/HpControls.tsx`: trailing item inside `data-card-section="hp-controls"` flex row (`combatHpControls`).
  - `lib/components/combatant-card/DamageEffectsPanel.tsx`: inside the expanded panel beside `"Custom:"` (`combatDamageEffects`), so collapsed cards add zero DOM elements.
  - `lib/components/combatant-card/CombatantCardHeader.tsx` (rendered by `lib/components/CombatantCard.tsx`): inline beside `data-testid="combatant-detail-toggle"` (`combatDetailConcentration`).
  - `lib/components/CombatantDetailPanel.tsx`: inline beside `"Concentration"` heading (`combatConcentrationPanel`).
  - `lib/components/combatant-card/ConditionFormModal.tsx`: inline beside `"Add condition — {combatantName}"` heading (`combatConditions`). The tip popover portals to `body` at `z-50`; `ConditionFormModal` is a custom fixed-position modal, so apply MUST verify the popover renders above the overlay, is interactive, and that opening or dismissing it does not close the modal (Escape closes the popover first; outside-click inside the popover does not dismiss the modal).
  - `lib/components/DeathSaveTracker.tsx`: inline beside `"Death Saves"` label (`combatDeathSaves`).
  - `lib/components/LairActionsSlot.tsx`: inline beside `"Lair Actions"` when active and beside `"Lair — Init {combatant.initiative}"` when inactive (`combatLairActions`; mutually exclusive branches so only one renders).
  - `lib/components/LegendaryActionsPanel.tsx`: inline beside `"LEGENDARY ACTIONS"` heading (`combatLegendaryActions`).
- Alternatives considered: wrapping combat cards in a single top-level help bar. Rejected because tips would be spatially disconnected from the specific non-obvious controls (`Custom:` damage type, `i` detail toggle, Death Saves).
- Proposal element addressed: Combat Setup and Active Combat `HelpTip` wiring and zero layout regression in dense cards.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional — `dm-inline-help-tips` scenarios `Combat Setup tips open and deep-link`, `HP Controls and Damage Effects tips open and deep-link`, `Concentration discoverability and Detail Panel tips open and deep-link`, `Condition, Death Save, Lair, and Legendary tips open and deep-link`; Non-functional — `Combat card controls remain visually subordinate and non-blocking`.

### Decision 4: Campaign Prep placement with repeating-section de-duplication

- Chosen: place one `HelpTip` per logical prep control so repeating lists never duplicate triggers:
  - `app/campaigns/CampaignEditor.tsx`: beside `"Current Chapter"` heading inside `data-testid="current-chapter-display"` (`campaignActiveChapter`).
  - `lib/components/SessionControl.tsx`: beside `"Force end (recovery)"` inside the active-session fragment (`sessionForceEnd`).
  - `lib/components/ChapterGuide/ChapterGuide.tsx` + `lib/components/ChapterGuide/GuideSectionBlock.tsx`: `ChapterGuide` identifies the first pushable section (derived from the existing `KIND_STYLES[kind].pushable` flag via an exported helper so the two cannot drift) and passes `showPushHelpTip?: boolean` to `GuideSectionBlock`, which renders `guidePushToPlayers` beside the push button (whose label varies: `Push to players`, `Sending…`, `Sent ✓`, `Resend`) only when `showPushHelpTip` is true.
  - `app/campaigns/[id]/prompts/page.tsx`: beside `"Prompt Builder"` `<h1>` (`promptsWorkflow`).
  - `app/monsters/ImportMonstersModal.tsx`: beside `"Import Monster(s)"` `<h2>` (`monstersJsonLairLegendary`).
- Alternatives considered: placing `HelpTip` on every `SortableChapterRow` and every `GuideSectionBlock`. Rejected because chapters with 10+ sections would flood the viewport with repeated `?` buttons.
- Proposal element addressed: Campaign Prep `HelpTip` wiring and zero clutter.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional — `dm-inline-help-tips` scenarios `Campaign Prep tips open and deep-link` and `ChapterGuide renders Push to players tip once`.

## Risks / Trade-offs

- See proposal for anchor drift, dense card crowding, and isolated unit test breakage.
- Additional technical trade-off: `HelpTip.test.tsx` mocks `@/lib/components/help/helpContext` (`useHelp`); updating `HelpTip.tsx` to call `useOptionalHelp()` requires updating that mock to export `useOptionalHelp` as well (1-line update in `tests/unit/components/help/HelpTip.test.tsx`).

## Rollback / Mitigation

- Trigger: regression in combat card layout, broken modal focus, or CI/typecheck failure after merge.
- Steps: revert the merge commit on `main` (pure UI wiring + additive `useOptionalHelp()` export; zero database, API, or preference schema changes).
- Data migration: none.
- Verification after rollback: `npm run typecheck`, `npm run test:unit`, and `npm run build` pass cleanly.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: treat as blocking; diagnose and fix in code, re-run local validation, and push. Never waive, lower, skip, or disable a check.
- If security checks fail: treat as blocking; remediate before merge and re-verify.
- If required reviews are blocked/stale: address all review findings, re-request review, and resolve every thread before enabling auto-merge.
- Escalation path and timeout: at most two automated fix iterations on PR triage; if still failing or blocked on an external dependency (#903/#904 unmerged), halt and report to the user.

## Open Questions

- See proposal (merge-order anchor confirmation from #903/#904; no unresolved technical design ambiguity).
