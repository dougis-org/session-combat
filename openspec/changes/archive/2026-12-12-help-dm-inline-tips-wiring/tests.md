---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (task 1, scenario: HelpTip outside HelpProvider renders nothing): extends `tests/unit/components/help/HelpTip.test.tsx` — renders `<HelpTip>` with no `HelpProvider` ancestor; asserts no exception is thrown and no trigger button is in the DOM
- [x] T2 (task 1, scenario: Strict useHelp still throws outside HelpProvider): extends `tests/unit/components/help/HelpTip.test.tsx` — renders a consumer calling `useHelp()` outside `HelpProvider`; asserts it throws `useHelp must be used within a HelpProvider`
- [x] T3 (task 2, scenario: All DM tip bindings are valid and unique): `tests/unit/components/help/dmTips.test.ts` — iterates over all 15 entries of `DM_HELP_TIPS`, asserting each `topicId` and `anchor` exists in `HELP_TIPS` with non-empty `tip` text, and all `tipId` values are unique and match `HELP_TIP_ID_PATTERN`
- [x] T4 (task 3, scenario: Combat Setup tips open and deep-link): `tests/unit/components/help/dmCombatSetupTips.test.tsx` — renders `CombatSetupView` inside `HelpContext.Provider` with `showInlineHints: true`; opens Encounter Scope and Quick Entry popovers, verifies frontmatter copy, clicks "Read more", and asserts `openHelp(topicId, anchor)` is called with each expected pair
- [x] T5 (task 4, scenario: HP Controls and Damage Effects tips open and deep-link): `tests/unit/components/help/dmActiveCombatTips.test.tsx` — renders `HpControls` and expanded `DamageEffectsPanel` inside `HelpContext.Provider`; opens each popover, verifies frontmatter copy, and asserts "Read more" calls `openHelp(topicId, anchor)`
- [x] T6 (task 4, scenario: Collapsed DamageEffectsPanel renders no extra tip): `tests/unit/components/help/dmActiveCombatTips.test.tsx` — renders `DamageEffectsPanel` collapsed inside `HelpContext.Provider`; asserts the Damage Effects tip trigger is absent until `+ Add effect` is clicked
- [x] T7 (task 5, scenario: Concentration discoverability and Detail Panel tips open and deep-link): `tests/unit/components/help/dmActiveCombatTips.test.tsx` — renders `CombatantCard` (covering `CombatantCardHeader`) and `CombatantDetailPanel` inside `HelpContext.Provider`; opens both Concentration tips, verifies frontmatter copy, and asserts "Read more" calls `openHelp(topicId, anchor)`
- [x] T8 (task 6, scenario: Condition, Death Save, Lair, and Legendary tips open and deep-link): `tests/unit/components/help/dmActiveCombatTips.test.tsx` — parameterized over `ConditionFormModal`, `DeathSaveTracker`, `LairActionsSlot` (active and inactive), and `LegendaryActionsPanel`; verifies popover copy and `openHelp(topicId, anchor)` deep-link (also open the tip inside `ConditionFormModal` and assert the popover is visible and interactive and the modal stays open)
- [x] T9 (task 7, scenario: Campaign Prep tips open and deep-link): `tests/unit/components/help/dmCampaignPrepTips.test.tsx` — renders `CampaignEditor` (with chapters expanded), `SessionControl` (DM with active session), and `ChapterGuide` inside `HelpContext.Provider`; opens each tip, verifies frontmatter copy, and asserts "Read more" calls `openHelp(topicId, anchor)`
- [x] T10 (task 7, scenario: ChapterGuide renders Push to players tip once): `tests/unit/components/help/dmCampaignPrepTips.test.tsx` — renders `ChapterGuide` with 3 pushable sections (`read-aloud` and `handout`) and 1 `dm-notes` section; asserts exactly one `Push to players` HelpTip trigger is rendered, inside the first pushable section
- [x] T11 (task 8, scenario: Campaign Prep tips open and deep-link): `tests/unit/components/help/dmCampaignPrepTips.test.tsx` — renders `PromptBuilderPage` (DM) and open `ImportMonstersModal` inside `HelpContext.Provider`; opens each tip, verifies frontmatter copy, and asserts "Read more" calls `openHelp(topicId, anchor)`
- [x] T12 (tasks 3, 4, 5, 6, 7, 8, scenario: Wired tips respect inline hints preference): parameterized across Combat Setup, Active Combat, and Campaign Prep suites — sets `help.showInlineHints` to `false` (and separately tests per-tip `dismissedTips`); asserts zero `HelpTip` triggers appear while primary DM controls remain visible and interactive
- [x] T13 (tasks 4, 5, scenario: Combat card controls remain visually subordinate and non-blocking): `tests/unit/components/help/dmActiveCombatTips.test.tsx` — renders `CombatantCard` with `showInlineHints: true`, opens a tip popover, asserts `identity-stats`, `hp-controls`, and `initiative` sections remain intact, no `aria-modal="true"` dialog is opened by the tip, and primary combat controls remain accessible
- [x] T14 (task 3, scenario: Wired DM surface tips open without network calls): `tests/unit/components/help/dmCombatSetupTips.test.tsx` — mocks `global.fetch`, opens a wired DM `HelpTip` popover, and asserts `fetch` is never called for help copy

## Traceability

Requirement -> scenario -> task -> test (scenario names as in `specs/**/spec.md`):

| Requirement | Scenarios | Task | Tests |
|---|---|---|---|
| HelpTip degrades gracefully without HelpProvider | HelpTip outside HelpProvider renders nothing; Strict useHelp still throws outside HelpProvider | 1 | T1, T2 |
| Centralized typed DM tip registry | All DM tip bindings are valid and unique | 2 | T3 |
| Combat Setup surfaces wire inline HelpTips | Combat Setup tips open and deep-link | 3 | T4 |
| Active Combat HP and Damage Effects wire inline HelpTips | HP Controls and Damage Effects tips open and deep-link; Collapsed DamageEffectsPanel renders no extra tip | 4 | T5, T6 |
| Concentration discoverability and Detail Panel wire inline HelpTips | Concentration discoverability and Detail Panel tips open and deep-link | 5 | T7 |
| Conditions, Death Saves, Lair, and Legendary surfaces wire inline HelpTips | Condition, Death Save, Lair, and Legendary tips open and deep-link | 6 | T8 |
| Campaign Prep surfaces wire inline HelpTips | Campaign Prep tips open and deep-link; ChapterGuide renders Push to players tip once | 7, 8 | T9, T10, T11 |
| Wired DM tips honor inline hints preference and dismissal | Wired tips respect inline hints preference | 3, 4, 5, 6, 7, 8 | T12 |
| Visual Subordination and Non-Blocking Table UX | Combat card controls remain visually subordinate and non-blocking | 4, 5 | T13 |
| Zero-Network Tip Copy | Wired DM surface tips open without network calls | 3 | T14 |
