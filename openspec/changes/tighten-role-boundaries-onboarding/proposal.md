## GitHub Issues

- #911 (Part of #896, Phase 5 — Companion UX Fixes Uncovered by Flow Audit)

## Why

- Problem statement: The flow audit found DM-private data and DM-only UI reachable by Players, and Player onboarding dead ends (no path from "accepted invite" to "attach my character"), plus DM-flavoured empty states shown to Players and unexplained form rules on auth pages.
- Why now / impact: `GET /api/campaigns/[id]` returns `notes` (DM private notes) to every active member; the Prompt Builder (`/campaigns/[id]/prompts`) is visible to and usable by Players and can embed DM notes. Onboarding friction blocks new Players from joining a party.
- Current vs desired behavior:
  - Current: Players receive `notes`; Prompts tab shown to all; accept-invite gives only a toast; `PartyMembershipPanel` empty state is "No characters to add."; `PlayerCampaignCard` links only Session Log; "Add your first session above." / "Link an existing encounter or create a new one" / DM "Active Campaigns" CTA shown to Players; `/register` has no inline username rules; `/reset-password` has no password checklist.
  - Desired: notes stripped server-side for non-DM; Prompts tab hidden and page guarded for non-DM; direct "Open Campaign →" after accept; empty states match `isDM`; rules shown inline.
- Constraints, assumptions, edge cases:
  - `app/campaigns/page.tsx` and `app/campaigns/[id]/sessions/page.tsx` are also edited by #909; keep edits there minimal and localized.
  - `useIsDM` returns `isDM=false` while loading; DM-only UI must not flash Player copy to DMs, so gate on `loading` too.
  - Role is derived server-side from the active membership (`assertCampaignAccess`), never from client input.
  - Library / Encounters visibility was flagged "review": assumption is they remain visible to Players (read-only already for Encounters); no change beyond empty-state copy.

## Scope

### In Scope

- Strip `notes` from `GET /api/campaigns/[id]` when caller role is not `dm`.
- Hide Prompts tab for non-DM in `app/campaigns/[id]/layout.tsx`; DM-only guard on `app/campaigns/[id]/prompts/page.tsx`.
- "Open Campaign →" link after accept on `/invitations` and `/campaigns`.
- `PartyMembershipPanel`: heading and `/characters` link when empty.
- `PlayerCampaignCard`: Members + Session Log links for active membership.
- Role-aware empty states on `/campaigns`, `/campaigns/[id]/sessions`, `/campaigns/[id]/encounters`.
- Inline username rules on `/register`; password checklist on `/reset-password`.
- Unit/integration tests for each.

### Out of Scope (non-goals)

- Changing Library/Encounters access rules or the PATCH/DELETE role checks.
- Redesigning onboarding beyond the listed links; character import flow itself.
- Server-side password/username validation changes.

## What Changes

- API: `app/api/campaigns/[id]/route.ts` GET omits `notes` for non-DM.
- UI: layout, prompts page, invitations page, campaigns page, sessions page, encounters page, `PartyMembershipPanel`, `PlayerCampaignCard`, register page, `ResetPasswordForm`, and a shared `PasswordRequirements` component extracted from register (same `data-testid`s).

### Capabilities

#### New Capabilities

- `campaign-role-visibility`: DM-only data and UI (notes, Prompt Builder) are hidden from Players; empty states match viewer role.
- `player-onboarding-ux`: post-accept navigation, party-membership guidance, player card links, and auth-form rule hints.

#### Modified Capabilities

- None (new capabilities avoid rewriting existing requirement blocks).

## Risks

- Risk / impact / mitigation: Other consumers of `GET /api/campaigns/[id]` might read `notes` as a Player (e.g. `fetchCampaignContext`) — mitigated by `notes` being optional in `Campaign` and tests covering the Prompt Builder gate. Merge conflicts with #909 in two files — mitigated by small, localized edits.
- Risk / impact / mitigation: Flash of Player empty state for DMs while role loads — mitigated by gating on `useIsDM().loading`.

## Open Questions

- No unresolved ambiguity exists; Library/Encounters review outcome is "no change" per assumption above (blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
