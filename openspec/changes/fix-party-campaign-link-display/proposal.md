## GitHub Issues

<!-- None linked. -->

## Why

- Problem statement: a party linked to a campaign is stored in `campaign.partyIds`, and `reassignPartyCampaign` removes the deprecated `party.campaignId`. `app/campaigns/page.tsx`, `app/parties/page.tsx` and `lib/utils/campaignContext.ts` still filter on `party.campaignId` from `GET /api/parties`.
- Why now / impact: the dashboard says "No party linked" (also for the default "Main Party" of every new campaign), the Parties page says "No Campaign", Prompt Builder gets no party, and saving any party edit sends `campaignId: ''`, which silently unlinks the party.
- Current vs desired behavior: links are written but not read back; desired is that every read reflects `campaign.partyIds`, edits never unlink unless the user changes the campaign, the campaign's party name is visible on the campaign pages, and campaign combat setup preselects that party.
- Constraints, assumptions, edge cases:
  - Campaigns without a `partyIds` array (unmigrated) still rely on the stored `party.campaignId`. `normalizeCampaign` returns `[]` for them, so the fallback must be server-side.
  - A party may be referenced by more than one campaign; a campaign may hold several parties.
  - The default "Main Party" is empty, and combat setup only holds the caller's own characters, so preselection must never produce an empty roster.
  - The Members tab already names each party inside its character-assignment panel; it is not visible from the other campaign tabs.

## Scope

### In Scope

- Derive `campaignId` from `campaign.partyIds` (legacy fallback) in party API responses.
- Parties editor sends `campaignId` only when the user changes it.
- Linked party name(s) in the campaign header, on every campaign tab.
- Preselect the linked party in campaign combat setup.
- Read-only report of likely already-unlinked parties.
- Make `backfillDefaultParties` follow `campaign.partyIds` (at archive, hand-update `openspec/specs/scripts/spec.md`). This and the unlinked-party report ship in a follow-up PR to keep each PR within the complexity gate.

### Out of Scope (non-goals)

- Removing `Party.campaignId` or migrating stored data.
- Automatically relinking parties.
- Adding players' shared characters to combat setup.
- Campaign-scoping the combat party dropdown.
- Showing the DM's party on player dashboard cards.

## What Changes

### New Capabilities

- `party-campaign-link-read` — party reads reflect the live campaign link; edits preserve it; unlinked parties can be reported.
- `campaign-party-display` — the campaign pages name the linked party.

### Modified Capabilities

- `party-selection-for-combat` — campaign-scoped combat setup defaults to the campaign's party instead of "No party".

## Risks

- Risk / impact / mitigation: preselection narrows the default roster (DM NPCs outside the party are no longer included) / surprise in combat / the selector and character count stay visible, "No party" remains selectable, and a party resolving to zero characters is not preselected.
- Risk / impact / mitigation: links already removed by an edit cannot be recovered from data / DM must relink by hand / the report lists candidates.

## Open Questions

No unresolved ambiguity exists. The change came from an explore session and the user asked for all artifacts.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
