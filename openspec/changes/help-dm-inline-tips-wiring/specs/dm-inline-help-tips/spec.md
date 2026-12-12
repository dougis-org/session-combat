## Purpose

Defines the placement, compile-time topic/anchor binding, preference gating, and deep-linking behavior of inline `HelpTip` popovers wired across high-friction Dungeon Master surfaces in Combat Setup, Active Combat, and Campaign Prep.

## ADDED Requirements

### Requirement: Centralized typed DM tip registry

The system SHALL define all 15 DM inline tip placements in `lib/components/help/dmTips.ts` using compile-time checked `HelpTopicId` and `HelpAnchorId<T>` values from `lib/help/topics.ts` and unique `tipId` values matching `HELP_TIP_ID_PATTERN`.

#### Scenario: All DM tip bindings are valid and unique

- **Given** `DM_HELP_TIPS` in `lib/components/help/dmTips.ts` and `HELP_TIPS` in `lib/help/topics.ts`
- **When** each entry is validated
- **Then** every `topicId` and `anchor` exists in `HELP_TIPS` with non-empty `tip` copy, and all 15 `tipId` values are unique and match `HELP_TIP_ID_PATTERN`

### Requirement: Combat Setup surfaces wire inline HelpTips

The system SHALL render `HelpTip` triggers in `lib/components/CombatSetupView.tsx` beside the encounter selector (standalone vs campaign scope) and beside the Quick Entry heading (merge behavior with library selections).

#### Scenario: Combat Setup tips open and deep-link

- **Given** `CombatSetupView` rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the user opens the Encounter Scope tip or Quick Entry tip and activates "Read more"
- **Then** the popover shows the frontmatter copy from `lib/help/topics.ts` and calls `openHelp(topicId, anchor)` for the corresponding `dm/combat-setup-and-initiative` anchor

### Requirement: Active Combat HP and Damage Effects wire inline HelpTips

The system SHALL render `HelpTip` triggers in `lib/components/combatant-card/HpControls.tsx` (HP shortcuts, Temp HP non-stacking, untyped vs typed damage) and inside the expanded panel of `lib/components/combatant-card/DamageEffectsPanel.tsx` beside `Custom:` (coupled damage type dropdown).

#### Scenario: HP Controls and Damage Effects tips open and deep-link

- **Given** `HpControls` and an expanded `DamageEffectsPanel` rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the user opens each tip and activates "Read more"
- **Then** each popover shows its frontmatter copy and calls `openHelp(topicId, anchor)` for the corresponding `dm/combat-hp-damage-and-concentration` anchor

#### Scenario: Collapsed DamageEffectsPanel renders no extra tip

- **Given** `DamageEffectsPanel` in its default collapsed state inside `HelpProvider`
- **When** the panel renders
- **Then** no `DamageEffectsPanel` HelpTip trigger is present in the DOM until `+ Add effect` is opened

### Requirement: Concentration discoverability and Detail Panel wire inline HelpTips

The system SHALL render a discoverability `HelpTip` beside the `i` detail toggle in `lib/components/combatant-card/CombatantCardHeader.tsx` (rendered by `lib/components/CombatantCard.tsx`) and a Concentration `HelpTip` beside the Concentration heading in `lib/components/CombatantDetailPanel.tsx`.

#### Scenario: Concentration discoverability and Detail Panel tips open and deep-link

- **Given** `CombatantCard` and `CombatantDetailPanel` rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the user opens the Detail Panel `i` tip or the Concentration section tip and activates "Read more"
- **Then** each popover displays its frontmatter copy and calls `openHelp(topicId, anchor)` for `dm/combat-hp-damage-and-concentration`

### Requirement: Conditions, Death Saves, Lair, and Legendary surfaces wire inline HelpTips

The system SHALL render `HelpTip` triggers in `ConditionFormModal.tsx`, `DeathSaveTracker.tsx`, `LairActionsSlot.tsx` (active or inactive branch), and `LegendaryActionsPanel.tsx`, each linked to its `dm/combat-conditions-deathsaves-lair` anchor.

#### Scenario: Condition, Death Save, Lair, and Legendary tips open and deep-link

- **Given** `ConditionFormModal`, `DeathSaveTracker`, `LairActionsSlot`, and `LegendaryActionsPanel` rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the user opens each surface's HelpTip and activates "Read more"
- **Then** each popover renders its frontmatter copy and calls `openHelp(topicId, anchor)` for `dm/combat-conditions-deathsaves-lair`

### Requirement: Campaign Prep surfaces wire inline HelpTips

The system SHALL render `HelpTip` triggers in `CampaignEditor.tsx` (Current Chapter header), `SessionControl.tsx` (`Force end (recovery)`), `ChapterGuide.tsx`/`GuideSectionBlock.tsx` (`Push to players`), `app/campaigns/[id]/prompts/page.tsx` (Prompt Builder workflow), and `ImportMonstersModal.tsx` (JSON Legendary/Lair authoring).

#### Scenario: Campaign Prep tips open and deep-link

- **Given** `CampaignEditor`, `SessionControl` (with active session as DM), `ChapterGuide`, `PromptBuilderPage` (as DM), and `ImportMonstersModal` (open) rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the user opens each surface's HelpTip and activates "Read more"
- **Then** each popover displays its frontmatter copy and calls `openHelp(topicId, anchor)` with its configured topic and anchor

#### Scenario: ChapterGuide renders Push to players tip once

- **Given** `ChapterGuide` with multiple pushable (`read-aloud` and `handout`) sections and `help.showInlineHints` true
- **When** the chapter renders
- **Then** exactly one `Push to players` HelpTip trigger is rendered, placed on the first pushable section

### Requirement: Wired DM tips honor inline hints preference and dismissal

The system SHALL hide all 15 wired DM `HelpTip` triggers when `preferences.help.showInlineHints` is false or when a tip's `tipId` is in `preferences.help.dismissedTips`, without hiding or disabling any primary DM control.

#### Scenario: Wired tips respect inline hints preference

- **Given** `preferences.help.showInlineHints` is false
- **When** any wired DM surface renders inside `HelpProvider`
- **Then** zero `HelpTip` trigger buttons appear in the DOM and all primary DM controls remain visible and interactive

### Requirement: Visual Subordination and Non-Blocking Table UX

The system SHALL keep all wired DM `HelpTip` triggers visually subordinate (`h-5 w-5` muted icon button) and non-blocking (Radix popover only, never a modal dialog) without removing or altering existing combat card `data-testid` sections or layout wrappers.

#### Scenario: Combat card controls remain visually subordinate and non-blocking

- **Given** a `CombatantCard` rendered inside `HelpProvider` with `help.showInlineHints` true
- **When** the card renders and a HelpTip popover opens
- **Then** existing card sections (`identity-stats`, `hp-controls`, `initiative`) remain intact, no `role="dialog"` with `aria-modal="true"` is opened by the tip, and primary combat controls remain accessible

### Requirement: Zero-Network Tip Copy

The system SHALL resolve all wired DM tip copy synchronously from build-time `HELP_TIPS` without network fetches (see `inline-help-primitives` scenario: `No fetch on open`).

#### Scenario: Wired DM surface tips open without network calls

- **Given** `fetch` is mocked and a wired DM surface renders inside `HelpProvider`
- **When** the user opens a wired `HelpTip`
- **Then** no help-content network request is issued
