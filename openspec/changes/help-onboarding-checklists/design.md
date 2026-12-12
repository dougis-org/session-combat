## Context

- Relevant architecture / dependencies / interfaces touched:
  - `lib/components/help/useHelpHints.ts` — provides `ready`, `showInlineHints`, `dismissedTips`, `isDismissed`, `dismissTip`, `resetDismissed` backed by `preferences.help`.
  - `lib/components/help/EmptyStateGuide.tsx` — renders title, body, primary CTA, and conditional `"How this works"` drawer trigger.
  - `lib/components/help/HelpTip.tsx` — Radix Popover inline hint reading frontmatter copy from `lib/help/topics.ts` (`HELP_TIPS`) with `"Read more"` and optional `"Dismiss tip"`.
  - `lib/components/help/InlineHelpLink.tsx` — typed link-styled button opening `HelpDrawer` to a topic/anchor.
  - `lib/preferences/schema.ts` — `HELP_TIP_ID_PATTERN` (`/^[A-Za-z0-9][A-Za-z0-9:_./#-]{0,79}$/`) and `HELP_DISMISSED_TIPS_MAX` (`50`), already validated and persisted via `PATCH /api/me/preferences`.
  - Target UI pages/components: `app/campaigns/page.tsx`, `app/invitations/page.tsx`, `app/characters/page.tsx`, `app/characters/[id]/page.tsx`, `app/parties/page.tsx`, `lib/components/PartyMembershipPanel.tsx`, `lib/components/GlobalDiceFab.tsx`, `lib/components/CampaignChat/Composer.tsx`, `app/profile/page.tsx`.
  - Content dependencies: `#906` (`player/quickstart`, `player/characters-and-dndbeyond`, `player/joining-campaigns-and-parties`, `shared/account-and-preferences`, `shared/campaign-chat-and-dice`), `#907` (troubleshooting cross-links), and `#903` (`dm/quickstart`, `dm/campaigns-and-parties`).

> Anchor IDs named below (`assign-party`, `dice-fab`, `visibility`) are provisional: at apply preflight they MUST be replaced by the anchors actually declared by #906/#907 in `lib/help/topics.ts`.

## Goals / Non-Goals

- See proposal for product goals and non-goals.
- Technical goals:
  - Keep `OnboardingChecklist` purely presentational + preference-aware (no data fetching inside the component); callers pass computed step statuses from state they already own.
  - Maintain zero regressions on existing keyboard navigation, focus traps, and `Escape` handling inside `GlobalDiceFab` and `CampaignChat`.
  - Ensure all `HelpTip` and `EmptyStateGuide` topic/anchor props remain strictly type-checked against `HelpTopicId` and `HelpAnchorId<T>` in `lib/help/topics.ts`.

## Decisions

### Decision 1: Presentational `OnboardingChecklist` backed by `useHelpHints()`

- Chosen: Build `lib/components/help/OnboardingChecklist.tsx` as a compact inline `<section>` card accepting `checklistId`, `title`, `subtitle?`, `steps` (`id`, `label`, `completed`, `href?`, `onAction?`, `actionLabel?`), and optional `guideTopicId` / `guideAnchor`. It reads `useHelpHints()` and returns `null` when `!ready` or `isDismissed(checklistId)`. Clicking its dismiss button calls `dismissTip(checklistId)`.
- Alternatives considered:
  - Fetching user progress inside `OnboardingChecklist`: rejected because `/campaigns` and `/invitations` already fetch campaigns, parties, characters, sessions, and invitations; duplicate fetches add latency and complicate tests.
  - Adding a new `help.dismissedChecklists` preference key: rejected because `preferences.help.dismissedTips` already accepts `onboarding:*` IDs under `HELP_TIP_ID_PATTERN` and is already cleared by `/profile`'s "Reset dismissed tips" button.
- Rationale and trade-offs: Reusing `dismissedTips` avoids schema/API churn and gives `/profile` restore for free. Trade-off: checklists share the 50-item eviction cap with dismissed `HelpTip` IDs, which is acceptable because there are only 2 checklists.
- Proposal element addressed: `OnboardingChecklist` component and dismissal/restore persistence.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: renders inline card with step completion indicators, action links, and dismiss button; persists dismissal via `dismissTip` and reappears after `resetDismissed` (`onboarding-checklists` scenarios: `Render compact inline checklist`, `Dismiss checklist and persist preference`, `Restore dismissed checklist from profile`, `Wait for preferences ready before rendering`).
  - Non-functional: non-blocking inline layout with keyboard-accessible dismiss control (`onboarding-checklists` scenario: `Non-blocking accessible layout`).

### Decision 2: DM First-Session Checklist on `/campaigns`

- Chosen: Render `OnboardingChecklist` with `checklistId="onboarding:dm-first-session"` on `app/campaigns/page.tsx` when `showActiveCampaigns` is true (DM or brand-new user with no player-only memberships). Compute step completion from existing page state:
  1. Create or Copy Campaign — `completed: dmCampaigns.length > 0`.
  2. Invite Players or Link Party — `completed: dmCampaigns.some((c) => parties.some((p) => p.campaignId === c.id))`.
  3. Add or Link Encounter — links to `/campaigns/${primaryDmId}/encounters` (or `/encounters`); remains actionable without extra N+1 encounter fetches.
  4. Start Session — `completed: Object.values(sessionsByCampaign).some(Boolean)`. `sessionsByCampaign` is filled by the page's existing per-campaign `sessions?limit=1` fetch after the main load (active campaigns only), so the step may flip to complete after the main `loading` flag clears; tests must await that fetch. No new fetch is added.
  5. Run Combat — links to `/campaigns/${primaryDmId}/combat` (or `/combat`); remains actionable without extra combat fetches.
- Alternatives considered: Firing extra `/api/campaigns/[id]/encounters` and `/api/combat` requests on `/campaigns` load. Rejected to avoid adding further N+1 requests on the hub page (the existing per-campaign session fetch is reused as-is).
- Rationale and trade-offs: Auto-checks the key milestones already loaded while keeping `/campaigns` fast.
- Proposal element addressed: DM First-Session Checklist on `/campaigns`.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: renders 5 DM steps for DMs/new users, auto-checks completed steps from live data, and hides for pure players (`onboarding-checklists` scenarios: `DM First-Session Checklist auto-checks live progress`, `Pure player does not see DM checklist`).

### Decision 3: Player Join & Play Checklist on `/campaigns` and `/invitations`

- Chosen: Render `OnboardingChecklist` with `checklistId="onboarding:player-join-play"` on `app/campaigns/page.tsx` (when `playerCampaigns.length > 0 || invitedCampaigns.length > 0`) and on `app/invitations/page.tsx` (always until dismissed). Steps:
  1. Create or Import Character — `completed: characters.length > 0` (on `/campaigns` only; unchecked on `/invitations`); link `/characters`.
  2. Accept Invite — `completed: playerCampaigns.length > 0` (on `/campaigns` only; unchecked on `/invitations`); link `/invitations`.
  3. Assign Character to Party on Members tab — always actionable (never auto-checked): `/campaigns` loads only the user's own `/api/parties` and `/api/characters`, which cannot prove membership in a campaign party. Links to `/campaigns/${primaryPlayerId}`.
  4. Join Live Session Chat — always actionable (never auto-checked); links to `/campaigns/${primaryPlayerId}` when available.

  On `/invitations`, step completion is not auto-checked: `joined` only holds invites accepted in the current page session and the page fetches no characters. All four steps render as unchecked, actionable links (Create/Import Character → `/characters`, Accept Invite → the pending invites on the page, remaining steps → `/campaigns`). The checklist is intentionally shown to every user on `/invitations` (including DM-only users) until dismissed; a user without invites is a plausible new player.
- Alternatives considered: Separate checklist IDs for `/campaigns` and `/invitations`. Rejected because dismissing the Player Join & Play Checklist on one page should not nag the player again on the other.
- Rationale and trade-offs: Single shared ID (`onboarding:player-join-play`) gives consistent cross-page dismissal; dual-role users (both DM and Player) can see and independently dismiss each checklist.
- Proposal element addressed: Player Join & Play Checklist on `/campaigns` and `/invitations`.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: renders 4 Player steps on `/campaigns` (when player/invited) and `/invitations`, auto-checks from live data, and shares dismissal across both routes (`onboarding-checklists` scenarios: `Player Join & Play Checklist on campaigns`, `Player Join & Play Checklist on invitations`, `Dismissal syncs across campaigns and invitations`).

### Decision 4: Guided Empty States with `EmptyStateGuide`

- Chosen: Replace plain empty-state text with `EmptyStateGuide` on:
  - `app/characters/page.tsx` (when `!loading && characters.length === 0`): explains manual creation vs D&D Beyond import, pairs CTA buttons (`Add New Character` + `Import from D&D Beyond`) with `topicId="player/characters-and-dndbeyond"`.
  - `app/parties/page.tsx` (when `!loading && parties.length === 0`): explains how parties filter Combat Setup and link to campaigns, pairs `Add New Party` CTA with `topicId="dm/campaigns-and-parties"`.
  - `app/invitations/page.tsx` (when `invitations.length === 0`): explains how campaign invites work and the post-accept step to assign a character on Members tab, pairs link CTA to `/campaigns` with `topicId="player/joining-campaigns-and-parties"`.
  - `lib/components/PartyMembershipPanel.tsx` (when `characters.length === 0 && !charactersUnavailable`): renders `EmptyStateGuide` with direct `<Link href="/characters">Create or Import Character</Link>` CTA and `topicId="player/joining-campaigns-and-parties"` `anchor="assign-party"`. Preserves error message when `charactersUnavailable` is true.
- Alternatives considered: Keeping plain `<p>` elements and adding standalone `InlineHelpLink`s. Rejected because `#908` explicitly calls for `EmptyStateGuide` to standardize empty-state UX and honor `help.showInlineHints`.
- Proposal element addressed: Upgrade high-friction empty states using `EmptyStateGuide`.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: each surface renders `EmptyStateGuide` with its primary CTA and `"How this works"` drawer trigger (`player-shared-inline-help` scenarios: `Characters empty state guides manual vs D&D Beyond`, `Parties empty state explains Combat Setup and campaigns`, `Invitations empty state explains invites and next step`, `PartyMembershipPanel empty state links to characters`).

### Decision 5: Inline `HelpTip` Popovers on Player & Shared Surfaces

- Chosen: Wire `<HelpTip>` triggers adjacent to high-friction controls using build-time typed `topicId` and `anchor` values from `#906` / `#907`:
  - `app/characters/page.tsx` (D&D Beyond Import panel heading/button) and `app/characters/[id]/page.tsx` (`Sync from D&D Beyond` control): `topicId="player/characters-and-dndbeyond"` (anchors are whatever `#906` declares for D&D Beyond import and re-sync; resolved at preflight).
  - `lib/components/PartyMembershipPanel.tsx` (`"Assign Your Characters to This Party"` heading): `topicId="player/joining-campaigns-and-parties"`, `anchor="assign-party"`.
  - `lib/components/GlobalDiceFab.tsx` (`"Roll dice"` dialog header): `topicId="shared/campaign-chat-and-dice"`, `anchor="dice-fab"`.
  - `lib/components/CampaignChat/Composer.tsx` (`Message visibility` select row): `topicId="shared/campaign-chat-and-dice"`, `anchor="visibility"`.
  - `app/profile/page.tsx` (section headings and concise helper copy for Dice, Chat, Combat, and Help & Onboarding settings): `topicId="shared/account-and-preferences"` (plus the setting anchors `#906` declares, resolved at preflight).
- Alternatives considered: Adding inline paragraphs everywhere instead of popovers. Rejected because `GlobalDiceFab` (`w-72`) and `CampaignChat` composer are space-constrained live session controls; compact `?` `HelpTip` triggers keep controls unobstructed while `/profile` benefits from brief helper copy plus `HelpTip`.
- Proposal element addressed: Wire `HelpTip` popovers into Player/Shared surfaces and `/profile` settings descriptions.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: each surface renders its `HelpTip` trigger when `showInlineHints` is true, opens popover with frontmatter copy, and deep-links to `HelpDrawer` (`player-shared-inline-help` scenarios: `D&D Beyond import and re-sync HelpTip`, `PartyMembershipPanel opt-in HelpTip`, `GlobalDiceFab HelpTip without blocking rolls`, `CampaignChat composer visibility HelpTip`, `Profile settings descriptions and HelpTip`).
  - Non-functional: popovers never block live session controls or trap focus (`player-shared-inline-help` scenario: `Inline triggers do not obscure live controls`).

## Risks / Trade-offs

- See proposal for product/dependency risks.
- Technical risk: `GlobalDiceFab` dialog closes on outside clicks via `useDicePoolState` (`panelRef.current.contains(target)`). Because Radix `Popover.Portal` renders popover content outside `panelRef`, clicking inside the `HelpTip` popover could trigger `GlobalDiceFab`'s outside-click close handler.
  - Impact: Clicking `"Read more"` or `"Dismiss tip"` inside `GlobalDiceFab`'s `HelpTip` might close the dice panel unexpectedly.
  - Mitigation: Verify during TDD whether `useDicePoolState`'s outside-click guard needs to ignore clicks inside `[data-radix-popper-content-wrapper]` (matching `HelpTip.tsx`'s existing Radix wrapper selector) and add a regression test.
- Technical risk: `CampaignChat` closes/collapses on `Escape`.
  - Impact: Pressing `Escape` while `HelpTip` popover is open in `ChatComposer` could collapse the chat dock.
  - Mitigation: `useDockState` already skips collapse when `e.defaultPrevented`; verify in a unit test that Radix Popover's Escape handling calls `preventDefault` so the dock stays open, and only add handling if it does not.

## Rollback / Mitigation

- Trigger: Broken navigation, layout obstruction in live sessions, or CI/typecheck regression after merge.
- Steps: Revert the implementation PR commit(s) cleanly (`git revert`). No database migrations or preference schema changes are introduced; any `onboarding:*` entries already written to `preferences.help.dismissedTips` remain valid strings under `HELP_TIP_ID_PATTERN` and are harmlessly ignored if `OnboardingChecklist` is reverted.
- Verification after rollback: Run unit tests, `npm run build`, and verify `/campaigns`, `/invitations`, `/characters`, `/parties`, `/profile`, `GlobalDiceFab`, and `CampaignChat` render cleanly.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: Block merge, diagnose the failing check from logs, fix in a follow-up commit (never waive, lower, skip, or disable checks), and re-run verification.
- If security checks fail: Block merge immediately, remediate the vulnerability (e.g., unsafe HTML, unescaped strings, or dependency issues), and verify the security check passes before proceeding.
- If required reviews are blocked/stale: Address all review comments, reply with evidence of fixes, and ensure zero unresolved review threads before enabling auto-merge; if blocked after two fix iterations or external approval is stale, escalate to the user.
- Escalation path and timeout: At most two autonomous fix iterations per failure class; escalate to the user with exact failing commands/checks if unresolved.

## Open Questions

- None beyond confirming exact frontmatter anchor IDs in `lib/help/topics.ts` once `#906` and `#907` merge (see proposal).

## Traceability Matrix

| Capability | Requirement | Scenarios | Tasks | Tests |
|---|---|---|---|---|
| `onboarding-checklists` | OnboardingChecklist renders a compact dismissible card | Render compact inline checklist; Dismiss checklist and persist preference; Restore dismissed checklist from profile; Wait for preferences ready before rendering | 3.1 | TC-01, TC-02, TC-03, TC-04 |
| `onboarding-checklists` | DM First-Session Checklist renders on /campaigns with live auto-check | DM First-Session Checklist auto-checks live progress; Pure player does not see DM checklist | 3.2 | TC-06, TC-07 |
| `onboarding-checklists` | Player Join & Play Checklist renders on /campaigns and /invitations | Player Join & Play Checklist on campaigns; Player Join & Play Checklist on invitations; Dismissal syncs across campaigns and invitations | 3.2, 3.3 | TC-08, TC-09, TC-10 |
| `onboarding-checklists` | Non-blocking accessible checklist layout | Non-blocking accessible layout | 3.1 | TC-05 |
| `onboarding-checklists` | Checklists add zero extra network fetches | Zero extra fetches on checklist render | 3.2, 3.3 | TC-06, TC-09 |
| `player-shared-inline-help` | High-friction empty states use EmptyStateGuide | Characters empty state guides manual vs D&D Beyond; Parties empty state explains Combat Setup and campaigns; Invitations empty state explains invites and next step; PartyMembershipPanel empty state links to characters; PartyMembershipPanel preserves error state when characters fail to load | 3.3, 3.4, 3.5 | TC-11, TC-12, TC-13, TC-14, TC-15 |
| `player-shared-inline-help` | Inline HelpTip popovers wire into Player and Shared surfaces | D&D Beyond import and re-sync HelpTip; PartyMembershipPanel opt-in HelpTip; GlobalDiceFab HelpTip without blocking rolls; CampaignChat composer visibility HelpTip; Profile settings descriptions and HelpTip | 3.5, 3.6, 3.7 | TC-16, TC-17, TC-18, TC-19, TC-20 |
| `player-shared-inline-help` | Inline triggers do not obscure live session controls | Inline triggers do not obscure live controls | 3.5, 3.6 | TC-21 |
| `player-shared-inline-help` | Wired help topics and anchors pass compile-time integrity | Typecheck enforces valid topic and anchor IDs | 4.1 | TC-22 |
