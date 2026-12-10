## Context

- `assertCampaignAccess` (`lib/utils/campaign.ts`) already returns `{ campaign, role }`; GET ignores `role`.
- `useIsDM(campaignId)` (`lib/hooks/useIsDM.ts`) gives `{ isDM, loading }`; layout, sessions and encounters already use it.
- `fetchCampaignContext` reads `/api/campaigns/[id]`; the Prompt Builder's "Include DM notes" toggle keys off `context.campaign.notes`.
- Register already has a password checklist (`data-testid="req-*"`); reset-password has none.

## Goals / Non-Goals

- Goals: server-side enforcement of the notes boundary plus UI defense in depth; minimal diffs in files shared with #909.
- Non-goals: see proposal.

## Decisions

### Decision 1: Strip notes server-side in GET

- Chosen: in `GET`, if `role !== 'dm'`, return `campaign` without `notes` (destructure); apply the same rule per item in the `GET /api/campaigns` list (`memberRole !== 'dm'`), which otherwise leaks notes for player/invited campaigns. Alternative: separate DM-only notes endpoint — rejected as larger and breaking for DM editors.
- Proposal element addressed: DM notes boundary.
- Requirements and testability: functional; unit test on route with player vs dm role (spec: "Player GET omits notes", "DM GET includes notes").

### Decision 2: Prompts tab hidden and page gated by `useIsDM`

- Chosen: filter tab in `layout.tsx` with `isDM` (like Guide); wrap `PromptBuilderPage` content in a gate that waits for `useIsDM`, renders a "DM only" notice with link back for non-DM, and only then mounts `PromptBuilderContent` (so no context/notes fetch for Players). Alternative: server redirect — rejected, pages are client components.
- Proposal element addressed: Prompts tab/page.
- Requirements and testability: spec scenarios "Prompts tab hidden for player", "Prompts page blocks player", "DM sees Prompts".

### Decision 3: Accept → Open Campaign link

- Chosen: `/invitations` keeps a `joined` list `{campaignId, name}` set on accept and renders "Open Campaign →" to `/campaigns/{id}`; `/campaigns` stores `acceptedCampaign` from `respondToInvitation` and renders the same link banner. Minimal state + one JSX block each.
- Requirements and testability: scenarios "Invitations accept shows link", "Campaigns accept shows link".

### Decision 4: PartyMembershipPanel and PlayerCampaignCard

- Chosen: always render heading "Assign Your Characters to This Party"; when `characters.length === 0 && !charactersUnavailable` render `Link` "Create or Import Character" → `/characters`. `PlayerCampaignCard` active state renders Members (`/campaigns/{id}`) and Session Log links.
- Requirements and testability: scenarios "Empty panel links to characters", "Active player card links".

### Decision 5: Role-aware empty states

- Chosen: `/campaigns` hides the "Active Campaigns" section when the user has no DM campaigns but has player/invited ones; sessions empty shows "Add your first session above." only when `isDM`, otherwise a neutral Player message; encounters likewise. All gate on `!loading` of role so DMs never see Player copy.
- Requirements and testability: scenarios "Player sessions empty", "DM sessions empty", "Player encounters empty", "Pure player campaigns page".

### Decision 6: Auth form hints

- Chosen: extract `PasswordRequirements` from register (identical markup/testids) and reuse in `ResetPasswordForm`; add static username rules text under the username input with `id` referenced by `aria-describedby`.
- Requirements and testability: scenarios "Register shows username rules", "Reset shows checklist updating live".

## Risks / Trade-offs

- Extracting `PasswordRequirements` touches register; mitigated by existing register tests staying green.

## Rollback / Mitigation

- Trigger: regression in notes visibility for DMs or broken register. Steps: revert the PR commit. No data migration. Verify DM edit of notes and register flow.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code; never waive or skip.
- If security checks fail: fix before push; escalate to user if the gate looks wrong.
- If required reviews are blocked/stale: re-request; escalate to user after the second fix iteration.
- Escalation path and timeout: report via `hc send t1z`.

## Open Questions

- None.
