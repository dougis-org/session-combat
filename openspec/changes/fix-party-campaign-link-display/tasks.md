# Tasks

Process (worktree, issue lifecycle, pre-commit review, PR triage, archive) is defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: agent via `/opsx:apply` | Reviewer(s): repository owner | Required approvals: per the `main` ruleset

## Preparation

- [ ] Enter the worktree `.worktrees/fix-party-campaign-link-display` and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt and ask the user to install it

## Execution

Write the failing test first.

- [x] 1. Add `withLinkedCampaignIds` to `lib/storage/partyRepo.ts` — verify: unit tests pass; tests: T1-T5
- [x] 2. Apply it to the responses in `app/api/parties/route.ts` and `app/api/parties/[id]/route.ts`, never to saved objects — verify: route and integration tests pass; tests: T6-T8
- [x] 3. Make `PartyEditor` in `app/parties/page.tsx` omit an unchanged `campaignId` — verify: unit tests pass; tests: T9-T10
- [x] 4. Show linked party name(s) in `app/campaigns/[id]/layout.tsx` — verify: layout tests pass; tests: T11-T15
- [x] 5. Add the default-party helper in `lib/utils/partySelection.ts` and use it in `lib/hooks/useCombat.ts` on load and `endCombat` — verify: unit tests pass; tests: T16-T21
- [x] 6. Add `lib/scripts/reportUnlinkedParties.ts` and a `package.json` script — verify: unit test passes and the script runs against a local database; tests: T22
- [x] 7. Update the party/campaign help article under `lib/help` or its content source for the header and combat default — verify: `node scripts/check-help-build.js`; tests: none (docs)
- [x] 8. Guard legacy `partyIds` migration writes in `lib/storage/partyRepo.ts` (Verity finding) — verify: unit tests pass; tests: T23
- [x] 9. Make `lib/scripts/backfillDefaultParties.ts` follow `campaign.partyIds` — verify: integration tests pass; tests: T24

## Pre-Commit Code Review

- [x] Run `openspec-review-code` before every commit and apply the clearly-correct findings (apply skill, step 8)

## Validation

- [ ] Run the repo's CI-equivalent checks (tests, build, lint/static analysis, security, coverage) and make them pass before pushing (apply skill, step 7)

## PR and Merge

Tasks 6 and 9 (T22, T24) ship in a follow-up PR from branch `fix-default-party-backfill`, merged after this one. Archive only after both merge.

- [ ] Open the PR (no linked issue)
- [ ] Drive it to merge with the `pr-reviewer` skill

## Traceability

- Party responses carry the live campaign link -> all four scenarios -> 1, 2
- Link derivation is bounded -> Many parties -> 1
- Edits preserve the campaign link -> Rename keeps the link, Selecting None unlinks -> 2, 3
- Unlinked parties can be reported without writes -> Report lists candidates -> 6
- Campaign header names the linked party -> all scenarios -> 4
- Campaign combat setup preselects the campaign party -> all scenarios -> 5
- Party selection is cleared when combat ends -> both scenarios -> 5
- Party selector is available in combat setup -> existing scenarios -> 5

- Legacy migration preserves concurrent links -> Campaign migrated by another request -> 8

- Default-party backfill follows the live link -> all scenarios -> 9

## Post-Merge

- [ ] Run `/opsx:archive`

## Workflow follow-up

- The user runs the unlinked-party report against production and relinks parties by hand, before any backfill run.
