## Context

- `app/layout.tsx` mounts `NavBar` globally; `app/campaigns/[id]/layout.tsx` mounts `SessionControl` in the campaign header.
- `GET /api/campaigns` returns `CampaignWithMembership[]` (`memberRole`, `memberStatus`) as a raw array.
- `ActiveCampaignBanner` (`lib/components/ActiveCampaignBanner.tsx`) consumes that endpoint.

## Goals / Non-Goals

- Goals: minimal, localized diffs; each fix covered by a test. Non-goals: see proposal.

## Decisions

### Decision 1: Remove duplicate chrome rather than gate it

- Chosen: delete page-local `NavBar` (profile) and `SessionControl` (sessions page); replace profile's `h-screen flex-col` wrapper with a plain `<main>` container so the document scrolls normally. Alternative (conditional render) rejected: layouts already own the chrome.
- Proposal element addressed: items 1, 2.
- Requirements and testability: spec scenarios "Profile renders no page-local NavBar", "Sessions page renders no SessionControl"; RTL tests assert absence/mocks not called.

### Decision 2: Banner parses array and filters client-side

- Chosen: accept `Array.isArray(data) ? data : []`; keep `status === 'active' && memberStatus === 'active'`; stable-sort DM (`memberRole === 'dm'`) first. Alternative (new API filter) rejected: out of scope, response shape unchanged. Banner resume links target `/campaigns/[id]/combat`; per issue, DM campaigns preferred for combat resume.
- Proposal element addressed: item 3.
- Requirements and testability: scenarios under "Active campaign banner"; RTL tests with mocked `fetch` returning arrays.

### Decision 3: Spells link in NavBar; tooltip via `title`

- Chosen: add `Spells` `Link` after `Monsters` in `NavBar`; `title="Concentration"` on the `C` pill. Alternative (Tools dropdown) rejected as scope creep.
- Proposal element addressed: item 4. Testability: NavBar and spells page RTL tests.

### Decision 4: Guide link on active DM cards

- Chosen: one `Link` to `/campaigns/${id}/guide` inserted in the existing action row of `activeCampaigns` cards (DM-only list), a single added block to keep #911 merges clean.
- Proposal element addressed: item 5. Testability: campaigns page test.

## Risks / Trade-offs

- See proposal.

## Rollback / Mitigation

- Revert the PR; no data migration. Verify by running `npm run test:unit` and `npm run build`.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code, re-run locally, push; never waive or disable a gate.
- If security checks fail: fix the finding; escalate to the user if it appears to be a false positive.
- If required reviews are blocked/stale: resolve all threads (including via GraphQL resolveReviewThread) and re-request review.
- Escalation path and timeout: after two fix iterations, report to the user.

## Open Questions

- None.
