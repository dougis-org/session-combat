## GitHub Issues

- #853

## Why

- Problem statement: #846 shipped a DM-only Chapter Guide with read-only `GET /api/campaigns/[id]/guide`. The only writer of `campaignGuides` is the template copy route, so a DM cannot add, fix or remove chapter content, and a campaign not created from a template can never have a guide.
- Why now / impact: Blocks #854 (editing UI) and #855 (backport). Editing is critical for DMs.
- Current vs desired behavior: Today guide content is immutable after copy. Desired: DM-only `PUT`/`DELETE /api/campaigns/[id]/guide/[chapterId]` replace or clear one chapter's sections, with saves of different chapters never clobbering each other.
- Constraints, assumptions, edge cases: Last-writer-wins per chapter (no 409). First write on a campaign with no guide doc must be race-free. Non-DMs get an identical 404 to GET (no leak). Orphaned chapter entries (chapter removed via PATCH) are not pruned. Repo is public: fixtures use synthetic text only.

## Scope

### In Scope

- New route file `app/api/campaigns/[id]/guide/[chapterId]/route.ts` with `PUT` and `DELETE`.
- `saveGuideChapter` and `clearGuideChapter` in `lib/storage/campaignGuideRepo.ts` (per-chapter atomic Mongo updates).
- Repo-owned timestamps for all guide writes, including `saveCampaignGuide` (caller `createdAt`/`updatedAt`/`_id` ignored).
- Unit and integration tests; delta to `openspec/specs/chapter-guide/spec.md`.

### Out of Scope (non-goals)

- UI (#854) and backport script (#855, which adds `createCampaignGuideIfAbsent`).
- Changes to `GET /api/campaigns/[id]/guide`, the `saveCampaignGuide` signature, `chapterSectionsSchema`, `CHAPTER_SECTION_LIMITS`, `lib/types.ts`.
- Pruning orphans from `PATCH /api/campaigns/[id]`.
- Optimistic locking/409, rate limiting, per-section endpoints, cross-chapter reorder, versioning/audit history.
- E2E (Playwright) tests.

## What Changes

- Add `PUT` (full replacement of a chapter's sections; `[]` equals delete) and `DELETE` (idempotent, never creates a doc) endpoints, DM-only, with bounded body (`GUIDE_BODY_MAX_BYTES` = 2 MiB) and existing `validateChapterSections`.
- Add `saveGuideChapter` (guarded upsert with E11000 retry, max 3 attempts) and `clearGuideChapter` (`$pull`, no upsert).
- **Behavior change:** `saveCampaignGuide` now stamps `updatedAt`/`createdAt` itself and ignores caller-supplied values (copy route unchanged).

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `chapter-guide` (`openspec/specs/chapter-guide/spec.md`): persistence requirement gains per-chapter write functions and repo-owned timestamps; new requirements for the DM write API, concurrency and orphan handling.

## Risks

- Race on first write (no doc yet) / duplicate docs or lost chapter / guarded upsert plus E11000 retry; covered by parallel integration test.
- Last-writer-wins overwrites a second tab's edit of the same chapter / accepted; revisit with `baseUpdatedAt`/409.
- Orphans accumulate invisibly / bounded by per-chapter limits, removed on campaign delete, purgeable via DELETE.
- Guide doc size approaching 16 MB with extreme content / unrealistic; storage errors surface as 500.

## Open Questions

- No unresolved ambiguity exists; the issue fixes the contract, order of checks and error bodies.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
