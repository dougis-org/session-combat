## Context

- Touches `lib/storage/campaignGuideRepo.ts` (`runStorageOp`, collection `campaignGuides`, unique index `{ campaignId: 1 }` already in `lib/db.ts`), new route `app/api/campaigns/[id]/guide/[chapterId]/route.ts` using `withAuthAndParams<{ id: string; chapterId: string }>`, `assertCampaignAccess` (`lib/utils/campaign.ts`), `readBoundedJson`/`boundedJsonErrorResponse` (`lib/server/readBoundedJson.ts`), and `validateChapterSections`/`CampaignGuideValidationError` (`lib/utils/campaignGuide.ts`, unchanged).
- Mirrors `app/api/campaigns/[id]/guide/route.ts` (GET) and the bounded-body pattern in `app/api/campaigns/[id]/rolls/route.ts`.

## Goals / Non-Goals

- Goals: per-chapter atomic writes with no whole-document read-modify-write; repo-owned timestamps; no information leak to non-DMs.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Route check order and error mapping

- Chosen: PUT: auth -> `assertCampaignAccess` + `role === 'dm'` (else 404 `Campaign not found`) -> `readBoundedJson` (413/400 `Invalid JSON`) -> chapter exists in `campaign.chapters` (404 `Chapter not found`) -> `validateChapterSections(body.sections, 'sections')` (400 with first issue; non-object body gives `sections: sections must be an array`) -> `saveGuideChapter` -> `200 { chapterId, sections }`. DELETE: auth -> access/DM -> `clearGuideChapter` -> `200 { chapterId, sections: [] }`; no chapter-existence check so orphans can be purged. Unexpected errors map to 500 `Failed to save campaign guide` / `Failed to delete campaign guide section`. `GUIDE_BODY_MAX_BYTES = 2 * 1024 * 1024` exported from the route file (60 x 5200 UTF-16 units x 3 bytes is about 0.95 MB; 2 MiB covers JSON escaping).
- Alternatives: validate before chapter check (rejected: spec order avoids work on bad chapter); 403 for non-DM (rejected: leaks existence).
- Proposal element: DM write endpoints, no leak.
- Requirements/testability: functional + security; scenarios "Role matrix", "Check ordering", "Validation", "Body bound", "Unknown chapter".

### Decision 2: Per-chapter atomic writes via guarded upsert

- Chosen: `saveGuideChapter`: empty array delegates to clear; else `updateOne({campaignId,'chapters.chapterId':chapterId},{$set:{'chapters.$.sections':sections,updatedAt:now}})`; if `matchedCount===0`, `updateOne({campaignId,'chapters.chapterId':{$ne:chapterId}},{$push:{chapters:{chapterId,sections}},$set:{updatedAt:now},$setOnInsert:{id:randomUUID(),campaignId,createdAt:now}},{upsert:true})`; on E11000 retry from step 1, max 3 attempts then throw. `clearGuideChapter`: `updateOne({campaignId},{$pull:{chapters:{chapterId}},$set:{updatedAt:now}})`, no upsert; emptied doc stays with `chapters: []`.
- Alternatives: whole-doc read-modify-write (rejected: clobbers parallel chapter saves); optimistic locking (rejected: out of scope).
- Proposal element: no clobber, race-free creation.
- Requirements/testability: reliability; scenarios "No clobber", "Clearing", E11000 retry unit tests.

### Decision 3: Repo-owned timestamps with injectable clock

- Chosen: one `const now = nowProvider()` per write; `updatedAt = now` always; `createdAt` only via `$setOnInsert` with the same `now`. `saveCampaignGuide` strips `createdAt`, `updatedAt`, `_id` from input, `$set`s the rest plus `updatedAt`, `$setOnInsert: { createdAt }`. `nowProvider` is module-internal (default `() => new Date()`) for tests; no time parameters.
- Alternatives: caller-supplied times (rejected: clients could forge); mongo `$currentDate` (rejected: harder to assert `createdAt === updatedAt`).
- Proposal element: timestamps behavior change.
- Requirements/testability: scenarios "Timestamps on first write / later write / clear / saveCampaignGuide ignores caller values".

### Decision 4: Orphans not pruned

- Chosen: PATCH leaves `campaignGuides` untouched; GET filters orphans; PUT rejects (404); DELETE purges; campaign delete cascades.
- Alternatives: prune on PATCH (rejected: `sanitizeChapters` may regenerate ids and destroy DM text).
- Requirements/testability: scenario "Orphaned entries are inert".

## Risks / Trade-offs

- Retry loop only handles E11000; other errors surface as 500. Last-writer-wins accepted. See proposal for the rest.

## Rollback / Mitigation

- Trigger: regression in guide writes or timestamps. Steps: revert the PR; no migration. Verify: existing GET still reads data written by the new routes; copy route still works.

## Operational Blocking Policy

- CI checks (including quality gates and coverage) fail: fix in code, re-validate locally, push; never waive or lower a gate.
- Security checks fail: fix before merge; never disable.
- Required reviews blocked/stale: re-request review; escalate to the user after one triage iteration without progress.
- Escalation path and timeout: after two fix iterations, escalate to the user.

## Open Questions

- None.
