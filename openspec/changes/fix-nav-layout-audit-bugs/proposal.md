## GitHub Issues

#909 (Part of #896)

## Why

- Problem statement: The application flow audit (#896 Phase 5) found five navigation/layout defects: duplicate chrome on `/profile` and `/campaigns/[id]/sessions`, a dead `ActiveCampaignBanner`, an undiscoverable `/spells` page, and no direct Guide link on DM campaign cards.
- Why now / impact: Broken chrome (double nav bars, double SSE connections, a banner that never renders) degrades every user's first impression; Phase 5 work is independent of Phases 1-4.
- Current vs desired behavior:
  - `/profile` renders `NavBar` twice (global in `app/layout.tsx` + page-local inside `h-screen flex-col`); desired: one, with the page scrolling correctly.
  - `/campaigns/[id]/sessions` renders `SessionControl` twice (layout header + page header); desired: only the layout instance.
  - `ActiveCampaignBanner` reads `data.campaigns`, but `GET /api/campaigns` returns a raw array of `CampaignWithMembership`, so it never renders; desired: parse the array, keep campaigns with `status === 'active'` and `memberStatus === 'active'`, prefer DM campaigns.
  - `/spells` is only reachable by URL; the yellow `C` pill has no explanation; desired: NavBar link and a `title` tooltip.
  - DM campaign cards on `/campaigns` lack a `Guide` link; desired: link to `/campaigns/[id]/guide`.
- Constraints, assumptions, edge cases: Edits to `app/campaigns/page.tsx` and `app/campaigns/[id]/sessions/page.tsx` must be surgical to merge cleanly with #911. Banner links must stay `/campaigns/[id]/combat`. Assumption: the existing `/campaigns/[id]/guide` route is valid for any DM campaign. Edge case: the sessions page's own `SessionControl` is currently shown only when no session is active; the layout instance covers both states.

## Scope

### In Scope

- Remove duplicate `NavBar` from `app/profile/page.tsx`; fix scroll container.
- Remove duplicate `SessionControl` (and its import) from `app/campaigns/[id]/sessions/page.tsx`.
- Fix `ActiveCampaignBanner` response parsing and active-member filtering, ordering DM campaigns first.
- Add `/spells` link to `NavBar`; add `title` tooltip to the `C` pill in `app/spells/page.tsx`.
- Add `Guide` link to active DM campaign cards in `app/campaigns/page.tsx`.
- Unit/integration tests for each fix.

### Out of Scope (non-goals)

- Redesigning `NavBar`, introducing a Tools/Reference dropdown.
- Changing `GET /api/campaigns` response shape.
- Other Phase 5 flow-audit items and #911 changes.

## What Changes

- `app/profile/page.tsx`: drop `NavBar` import/usage; replace `h-screen` flex wrapper with a simple container.
- `app/campaigns/[id]/sessions/page.tsx`: delete `SessionControl` import and JSX block.
- `lib/components/ActiveCampaignBanner.tsx`: treat response as array, filter `status === 'active' && memberStatus === 'active'`, sort DM first.
- `lib/components/NavBar.tsx`: add `Spells` link.
- `app/spells/page.tsx`: `title="Concentration"` on `C` pill.
- `app/campaigns/page.tsx`: add `Guide` link in active DM card action row.

### Capabilities

#### New Capabilities

- `app-navigation-layout`: single-instance global chrome, banner resume behavior, spells discoverability, and campaign card quick links.

#### Modified Capabilities

<!-- None: no existing requirement-level behavior changes. -->

## Risks

- Risk / impact / mitigation: Removing `h-screen` could alter profile scrolling — mitigated by test and manual build check. Banner now renders for users who previously never saw it — intended; dismissal via sessionStorage remains. Merge conflicts with #911 — mitigated by minimal, localized diffs.

## Open Questions

- No unresolved ambiguity exists; the issue defines scope and acceptance criteria.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
