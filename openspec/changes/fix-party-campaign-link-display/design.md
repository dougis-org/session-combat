## Context

- `lib/storage/partyRepo.ts`: `loadParties`, `findLinkedCampaignIds`, `legacyCampaignStillLinked`, `loadPartiesByCampaign`.
- Routes: `app/api/parties/route.ts`, `app/api/parties/[id]/route.ts`, `app/api/campaigns/[id]/parties/route.ts` (already correct).
- UI: `app/parties/page.tsx` (`PartyEditor`), `app/campaigns/[id]/layout.tsx`, `lib/hooks/useCombat.ts`, `lib/utils/partySelection.ts`.

## Goals / Non-Goals

- See proposal. Additionally: no new client-side linkage logic.

## Decisions

### Decision 1: Derive `campaignId` in party API responses

- Chosen: a repo helper (`withLinkedCampaignIds(parties)`) that runs one `campaigns` query for all party ids and sets `campaignId` from the live link; otherwise keeps the stored value only if that campaign exists and has no `partyIds` array; otherwise omits it. With several links, the stored value wins if it is among them, else the lowest campaign id. Applied to `GET /api/parties`, `GET /api/parties/[id]`, and the `POST`/`PUT` response bodies. Never applied to objects passed to `saveParty`.
- Alternatives: filter on `campaign.partyIds` in each client (breaks unmigrated campaigns, three call sites); keep writing `party.campaignId` (two sources of truth).
- Proposal element addressed: derived reads. Fixes dashboard, onboarding checklist, Parties page, editor default and Prompt Builder without changing them.
- Requirements and testability: `party-campaign-link-read`; unit tests with a mocked db, integration test link → list → rename → list. One query per request, no N+1.

### Decision 2: Editor omits an unchanged `campaignId`

- Chosen: `PartyEditor` passes `campaignId` only when it differs from its initial value; omitted means "no change" in the API.
- Alternatives: rely on Decision 1 alone (a stale page could still unlink).
- Proposal element addressed: edits never unlink unintentionally.
- Requirements and testability: `PartyEditor` unit test on the `onSave` payload.

### Decision 3: Party name in the campaign layout header

- Chosen: the layout fetches `GET /api/campaigns/{id}/parties` and renders "Party: <names>" beside the campaign name; if the list is empty and the viewer is DM, "No party linked" with a `/parties` link. A failed fetch renders nothing.
- Alternatives: Members tab only (already named there, not visible elsewhere).
- Proposal element addressed: party name in the campaign.
- Requirements and testability: `campaign-party-display`; `tests/unit/components/CampaignLayout.test.tsx`.

### Decision 4: Preselect in `useCombat`

- Chosen: when `campaignId` is set and exactly one loaded party is linked to it and resolves to at least one library character, select it on load; `endCombat` restores the same default. A pure helper in `lib/utils/partySelection.ts` computes it.
- Linked parties come from `GET /api/campaigns/{id}/parties` intersected with the loaded library, because one display `campaignId` per party hides multiple links; a failed request preselects nothing.
- Alternatives: preselect the first of several (arbitrary).
- Proposal element addressed: combat preselect.
- Requirements and testability: `party-selection-for-combat`; helper and hook unit tests.

### Decision 5: Read-only unlinked-party report

- Chosen: `lib/scripts/reportUnlinkedParties.ts` (conventions of `lib/scripts/cliCommon.ts`) lists, per user, parties that no campaign references and campaigns with no party. It writes nothing.
- Alternatives: auto-relink (intent is unknowable).
- Proposal element addressed: already-unlinked parties.
- Requirements and testability: `party-campaign-link-read`; unit test of the pure classification.

### Decision 6: Backfill follows `campaign.partyIds`

- Chosen: candidates are chosen from `partyIds` when present, else the legacy `campaignId`; new parties are always linked through `partyIds` (guarded on the value read), and a failed link deletes the new party.
- Alternatives: retire the script (still needed for party-less campaigns).
- Proposal element addressed: backfill duplicates.
- Requirements and testability: `party-campaign-link-read`; integration tests.

## Risks / Trade-offs

- A party deliberately unlinked looks the same as one unlinked by the bug / report overstates / label output as candidates.
- `loadPartiesByCampaign` lazily writes `partyIds` for unmigrated campaigns, so the header fetch can migrate a campaign / existing behavior of the Members tab / none needed.

## Rollback / Mitigation

- Trigger and steps: wrong linkage shown or combat setup regression → revert the PR.
- Data migration: none.
- Verification after rollback: `GET /api/parties` returns stored documents unchanged.

## Operational Blocking Policy

- CI, coverage and quality gates: fix and re-run; if still blocked after two fix iterations, stop and ask the user.
- Review: unresolved threads block merge; escalate to the user after 24 hours without a response.
- Security findings: block merge; escalate immediately.

## Open Questions

- None.
