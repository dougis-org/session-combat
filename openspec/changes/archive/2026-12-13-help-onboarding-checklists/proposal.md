## GitHub Issues

#908
#896

## Why

- Problem statement: New Dungeon Masters and Players still encounter dead-end empty states and unspoken multi-step onboarding choreographies across `/campaigns`, `/invitations`, `/characters`, `/parties`, and `/campaigns/[id]`. Meanwhile, high-friction Player and Shared controls (`GlobalDiceFab`, `CampaignChat`, D&D Beyond Import/Re-Sync, `PartyMembershipPanel`, and `/profile`) lack inline `HelpTip` popovers that surface rules in place.
- Why now / impact: Inline help primitives (`HelpTip`, `EmptyStateGuide`, `useHelpHints`) and the `help` preference domain (`help.showInlineHints`, `help.dismissedTips`) are now live on `main` (via `#901` and `#902`). Phase 4a (`#906`) and Phase 4b (`#907`) author the Player, Shared, and Troubleshooting articles and frontmatter anchors. Wiring role-aware checklists, guided empty states, and inline `HelpTip` popovers completes Phase 4 so users can self-onboard and self-unblock without leaving their workflow.
- Current vs desired behavior:
  - Currently, `/campaigns` and `/invitations` show no role-aware onboarding checklist; `/characters`, `/parties`, `/invitations`, and `PartyMembershipPanel` render plain empty-state text without `EmptyStateGuide` links into the Help drawer; and D&D Beyond Import/Re-Sync, `GlobalDiceFab`, `CampaignChat` composer, `PartyMembershipPanel`, and `/profile` settings lack inline `HelpTip` triggers.
  - Desired: A compact, dismissible, non-blocking `OnboardingChecklist` card renders the DM First-Session Checklist on `/campaigns` (auto-checking completed steps from live user data where available) and the Player Join & Play Checklist on `/campaigns` and `/invitations`, persisted via `preferences.help.dismissedTips` and restorable via `/profile`'s "Reset dismissed tips" control. High-friction empty states use `EmptyStateGuide`, and Player/Shared surfaces wire typed `HelpTip` popovers using anchors from `#906` and `#907`.
- Constraints, assumptions, edge cases:
  - Checklists MUST be compact inline cards, never blocking modal tours, and MUST NOT obscure live session controls (`CampaignChat`, `GlobalDiceFab`, `SessionControl`).
  - Dismissal persists via `useHelpHints().dismissTip(id)` into `preferences.help.dismissedTips` (IDs must match `HELP_TIP_ID_PATTERN`, e.g., `onboarding:dm-first-session` and `onboarding:player-join-play`) and respects `ready` from `useHelpHints()` to avoid flash-before-hydration.
  - Inline `HelpTip` and `EmptyStateGuide` require compile-time `HelpTopicId` and `HelpAnchorId<T>` entries generated into `lib/help/topics.ts` from `content/help/` articles delivered by `#906` and `#907` (and `#903` for DM campaign/party guides). Stage 2 (`/opsx:apply`) is blocked until those articles and anchors are merged on `main`.
  - Users can be both a DM and a Player (or brand-new with no campaigns yet): `/campaigns` must show the relevant checklist(s) cleanly without locking pure players into DM-only empty states or hiding the DM checklist from new users creating their first campaign.
  - `PartyMembershipPanel` must preserve its error state (`charactersUnavailable`) and existing "Create or Import Character" link when `characters.length === 0`.

## Scope

### In Scope

- Create `lib/components/help/OnboardingChecklist.tsx`: compact, dismissible, keyboard-accessible card component backed by `useHelpHints()` (`preferences.help.dismissedTips`), supporting step completion badges, action links/callbacks, optional help drawer link, and a Dismiss button.
- Render **DM First-Session Checklist** (`onboarding:dm-first-session`) on `app/campaigns/page.tsx` covering: Create/Copy Campaign -> Invite Players or Link Party -> Add/Link Encounter -> Start Session -> Run Combat, auto-checking completed steps from live data already loaded on `/campaigns` (campaigns, linked parties, logged sessions) where available.
- Render **Player Join & Play Checklist** (`onboarding:player-join-play`) on `app/campaigns/page.tsx` and `app/invitations/page.tsx` covering: Create/Import Character -> Accept Invite -> Assign Character to Party on Members tab -> Join Live Session Chat, auto-checking only the steps named in design.md Decisions 2–3 from data already loaded on `/campaigns`; on `/invitations` all steps are unchecked actionable links.
- Upgrade high-friction empty states using `EmptyStateGuide`:
  - `app/characters/page.tsx`: Create manually vs D&D Beyond import guide link.
  - `app/parties/page.tsx`: Explain how parties filter Combat Setup + campaign linking.
  - `app/invitations/page.tsx`: Explain how campaign invites work + post-accept next step.
  - `lib/components/PartyMembershipPanel.tsx`: Direct link to `/characters` when empty (when `!charactersUnavailable`) + `HelpTip` explaining character opt-in.
- Wire `HelpTip` popovers into Player and Shared surfaces using frontmatter anchors from `#906` / `#907`:
  - D&D Beyond Import (`app/characters/page.tsx`) & Re-Sync (`app/characters/[id]/page.tsx`).
  - `lib/components/GlobalDiceFab.tsx` (pool + modifier + `d%` instant roll + active session chat gate).
  - `lib/components/CampaignChat/Composer.tsx` (visibility modes & `@mention` whisper guide).
  - `app/profile/page.tsx` (concise setting descriptions / `HelpTip` triggers for Dice, Chat, Combat, and Help & Onboarding sections).
- Unit tests covering DM vs Player checklist rendering, live auto-check states, dismissal persistence and `/profile` restore, empty-state guide links, and `HelpTip` wiring across Player/Shared surfaces.

### Out of Scope (non-goals)

- Authoring Markdown help articles under `content/help/` (owned by `#903`, `#904`, `#906`, `#907`).
- Wiring `HelpTip` popovers into DM-only combat/session surfaces (`CombatSetupView`, `HpControls`, `DamageEffectsPanel`, `CombatantDetailPanel`, `ConditionFormModal`, `DeathSaveTracker`, `SessionControl`, `ImportMonstersModal` — owned by `#905`).
- Adding new backend API endpoints or modifying `lib/preferences/schema.ts` (existing `help.dismissedTips` and `help.showInlineHints` already support checklist IDs).
- Blocking modal product tours, spotlight overlays, or server-side onboarding progress tracking beyond live data already fetched by the page.

## What Changes

### Capabilities

#### New Capabilities

- `onboarding-checklists`: Dismissible, role-aware `OnboardingChecklist` component and its DM First-Session and Player Join & Play instances on `/campaigns` and `/invitations`, with live step auto-checking and `preferences.help.dismissedTips` persistence.
- `player-shared-inline-help`: Upgraded `EmptyStateGuide` empty states on `/characters`, `/parties`, `/invitations`, and `PartyMembershipPanel`, plus inline `HelpTip` popovers and setting guidance across D&D Beyond Import/Re-Sync, `GlobalDiceFab`, `CampaignChat`, `PartyMembershipPanel`, and `/profile`.

#### Modified Capabilities

- None. Existing contracts remain valid verbatim: `player-onboarding-ux` "Empty panel links to characters" is retained (the `/characters` link and heading stay, wrapped in `EmptyStateGuide`), and `profile-settings` "Help & Onboarding settings section" is unchanged (descriptions and `HelpTip` triggers are additive).

## Risks

- Risk: Anchor or slug mismatch with `#906`/`#907` (or `#903`) articles once merged.
  - Impact: TypeScript compilation fails because `HelpTip` and `EmptyStateGuide` enforce `HelpTopicId` and `HelpAnchorId<T>` at compile time.
  - Mitigation: Stage 2 (`/opsx:apply`) verifies exact topic/anchor IDs in `lib/help/topics.ts` after `#906` and `#907` merge (and runs `npm run help:generate-topics` / `contentIntegrity.test.ts`).
- Risk: Flash of dismissed checklist before preferences hydrate (`ready === false`).
  - Impact: Returning users who dismissed the checklist briefly see it jump on screen.
  - Mitigation: `OnboardingChecklist` returns `null` until `useHelpHints().ready` is `true`, matching `HelpTip`.
- Risk: Extra network requests on `/campaigns` or `/invitations` slowing initial render to compute step completion.
  - Impact: Latency regression or unnecessary API load.
  - Mitigation: Auto-check only from data already fetched by the page (`campaigns`, `parties`, `characters`, `sessionsByCampaign` on `/campaigns`; `invitations` and `joined` on `/invitations`); leave steps without local data unchecked as actionable links rather than adding N+1 fetches.
- Risk: Popover or checklist interfering with live session controls (`GlobalDiceFab` dialog focus trap, `CampaignChat` `Escape` handler, or `PartyMembershipPanel` toggles).
  - Impact: Keyboard navigation regression or obscured controls during live play.
  - Mitigation: Place `HelpTip` inside existing header/label rows using Radix Portal (`z-50`) and test focus/keyboard behavior extending existing page/component tests (`tests/unit/components/*Page.test.tsx`, `PartyMembershipPanel.test.tsx`, `CampaignChat/CampaignChat.*.test.tsx`).

## Open Questions

No unresolved ambiguity exists; all product decisions (dismissible inline cards via `preferences.help.dismissedTips`, `/profile` restore path, empty-state targets, and Player/Shared `HelpTip` placements) are confirmed in `#908` and `docs/help-platform-plan.md`. Exact frontmatter anchor names from `#906`/`#907` will be confirmed against `lib/help/topics.ts` during Stage 2 preflight.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
