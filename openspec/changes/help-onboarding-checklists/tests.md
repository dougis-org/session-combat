---
name: tests
description: Test cases for help-onboarding-checklists (#908)
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Each test case maps to a task in `openspec/changes/help-onboarding-checklists/tasks.md` and a scenario in `openspec/changes/help-onboarding-checklists/specs/`.

## Test Cases

### OnboardingChecklist (`tests/unit/help/OnboardingChecklist.test.tsx`)

- [ ] TC-01 (task 3.1, scenario: `onboarding-checklists / Render compact inline checklist`): Renders an inline `<section>` card (no `role="dialog"` or `aria-modal`) with title, step completion states, actionable links, optional guide trigger, and Dismiss button when `ready` is true and `checklistId` is not dismissed.
- [ ] TC-02 (task 3.1, scenario: `onboarding-checklists / Dismiss checklist and persist preference`): Clicking the Dismiss button calls `dismissTip(checklistId)` once and hides the checklist once `checklistId` is present in `help.dismissedTips`.
- [ ] TC-03 (task 3.1, scenario: `onboarding-checklists / Restore dismissed checklist from profile`): After `resetDismissed()` clears `help.dismissedTips` from `/profile`, a previously dismissed `OnboardingChecklist` renders again.
- [ ] TC-04 (task 3.1, scenario: `onboarding-checklists / Wait for preferences ready before rendering`): Returns `null` (nothing rendered) while `useHelpHints().ready` is `false`.
- [ ] TC-05 (task 3.1, scenario: `onboarding-checklists / Non-blocking accessible layout`): Step links and the Dismiss button are keyboard focusable via Tab and render inline without modal backdrops or focus traps.

### Role-Aware Checklists on `/campaigns` & `/invitations`

- [ ] TC-06 (task 3.2, scenarios: `onboarding-checklists / DM First-Session Checklist auto-checks live progress`, `onboarding-checklists / Zero extra fetches on checklist render`): In `tests/unit/components/CampaignsPage.test.tsx`, `/campaigns` renders `onboarding:dm-first-session` for a DM with 5 steps, auto-checks Create/Copy Campaign, Invite Players or Link Party, and Start Session from existing page data, and issues no additional fetch calls beyond the page's existing endpoints.
- [ ] TC-07 (task 3.2, scenario: `onboarding-checklists / Pure player does not see DM checklist`): In `tests/unit/components/CampaignsPage.test.tsx`, a user with player/invited memberships and zero DM campaigns does not see `onboarding:dm-first-session`.
- [ ] TC-08 (task 3.2, scenario: `onboarding-checklists / Player Join & Play Checklist on campaigns`): In `tests/unit/components/CampaignsPage.test.tsx`, a player with one character and one active player campaign sees `onboarding:player-join-play` with Create/Import Character and Accept Invite auto-checked and Assign Character to Party left unchecked and linking to `/campaigns/[id]`.
- [ ] TC-09 (task 3.3, scenarios: `onboarding-checklists / Player Join & Play Checklist on invitations`, `onboarding-checklists / Zero extra fetches on checklist render`): In `tests/unit/components/InvitationsPage.test.tsx`, `/invitations` renders `onboarding:player-join-play` with all steps unchecked, Create/Import Character linking to `/characters`, and no issuing extra fetch calls.
- [ ] TC-10 (task 3.3, scenario: `onboarding-checklists / Dismissal syncs across campaigns and invitations`): In `tests/unit/components/InvitationsPage.test.tsx`, dismissing `onboarding:player-join-play` persists that ID in `help.dismissedTips` so both `/invitations` and `/campaigns` suppress the checklist until reset.

### Guided Empty States (`EmptyStateGuide`)

- [ ] TC-11 (task 3.4, scenario: `player-shared-inline-help / Characters empty state guides manual vs D&D Beyond`): In `tests/unit/components/CharactersPage.test.tsx`, `/characters` with zero characters renders `EmptyStateGuide` with manual/import CTAs and a "How this works" trigger opening `HelpDrawer` to `player/characters-and-dndbeyond`.
- [ ] TC-12 (task 3.4, scenario: `player-shared-inline-help / Parties empty state explains Combat Setup and campaigns`): In `tests/unit/components/PartiesPage.test.tsx`, `/parties` with zero parties renders `EmptyStateGuide` with "Add New Party" CTA and a "How this works" trigger opening `HelpDrawer` to `dm/campaigns-and-parties`.
- [ ] TC-13 (task 3.3, scenario: `player-shared-inline-help / Invitations empty state explains invites and next step`): In `tests/unit/components/InvitationsPage.test.tsx`, `/invitations` with zero pending invitations renders `EmptyStateGuide` explaining invites and post-accept character assignment with a `/campaigns` CTA and "How this works" trigger for `player/joining-campaigns-and-parties`.
- [ ] TC-14 (task 3.5, scenario: `player-shared-inline-help / PartyMembershipPanel empty state links to characters`): In `tests/unit/components/PartyMembershipPanel.test.tsx`, `PartyMembershipPanel` with `characters=[]` and `charactersUnavailable=false` renders `EmptyStateGuide` with a `/characters` link ("Create or Import Character") and "How this works" trigger for `player/joining-campaigns-and-parties#assign-party`.
- [ ] TC-15 (task 3.5, scenario: `player-shared-inline-help / PartyMembershipPanel preserves error state when characters fail to load`): In `tests/unit/components/PartyMembershipPanel.test.tsx`, `PartyMembershipPanel` with `characters=[]` and `charactersUnavailable=true` shows "Could not load your characters." without the creation CTA.

### Inline `HelpTip` Wiring on Player & Shared Surfaces

- [ ] TC-16 (task 3.5, scenario: `player-shared-inline-help / PartyMembershipPanel opt-in HelpTip`): In `tests/unit/components/PartyMembershipPanel.test.tsx`, activating the `HelpTip` beside "Assign Your Characters to This Party" displays frontmatter copy from `player/joining-campaigns-and-parties#assign-party` and opens `HelpDrawer` on "Read more".
- [ ] TC-17 (task 3.6, scenario: `player-shared-inline-help / D&D Beyond import and re-sync HelpTip`): In `tests/unit/components/CharactersPage.test.tsx` and `tests/unit/components/CharacterDetailPage.test.tsx`, D&D Beyond Import on `/characters` and "Sync from D&D Beyond" on `/characters/[id]` render `HelpTip` triggers referencing `player/characters-and-dndbeyond` with frontmatter copy and "Read more".
- [ ] TC-18 (task 3.6, scenario: `player-shared-inline-help / GlobalDiceFab HelpTip without blocking rolls`): In `tests/unit/components/GlobalDiceFab.test.tsx`, opening `GlobalDiceFab` renders the `HelpTip` for `shared/campaign-chat-and-dice#dice-fab`, clicking inside the popover does not close the dice dialog, and dice pool / roll controls remain interactive.
- [ ] TC-19 (task 3.6, scenario: `player-shared-inline-help / CampaignChat composer visibility HelpTip`): In `tests/unit/components/CampaignChat/CampaignChat.composer.test.tsx`, activating the `HelpTip` beside the visibility selector in `ChatComposer` displays `shared/campaign-chat-and-dice#visibility` copy and pressing Escape closes the popover without collapsing the chat drawer.
- [ ] TC-20 (task 3.7, scenario: `player-shared-inline-help / Profile settings descriptions and HelpTip`): In `tests/unit/components/ProfilePage.test.tsx`, `/profile` renders concise setting descriptions and `HelpTip` triggers referencing `shared/account-and-preferences` across Dice, Chat, Combat, and Help & Onboarding sections.
- [ ] TC-21 (task 3.5, task 3.6, scenario: `player-shared-inline-help / Inline triggers do not obscure live controls`): Across `GlobalDiceFab`, `CampaignChat`, and `PartyMembershipPanel` tests, toggling `help.showInlineHints` between `true` and `false` keeps all primary controls enabled, interactive, and keyboard-reachable.
- [ ] TC-22 (task 4.1, scenario: `player-shared-inline-help / Typecheck enforces valid topic and anchor IDs`): Running `npm run typecheck` confirms every `HelpTip` and `EmptyStateGuide` `topicId` and `anchor` resolves cleanly against `lib/help/topics.ts`.
