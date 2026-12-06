---
name: tests
description: TDD test cases for campaign-chapter-guide (#846)
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Every case maps to an execution task in `openspec/changes/campaign-chapter-guide/tasks.md` and a scenario in `openspec/changes/campaign-chapter-guide/specs/chapter-guide/spec.md`.

## Test Cases

### Task E1 — Types, backend validation, `campaignGuides` repo, index & cascade delete

- [x] T1.1 (task E1, scenario: "Guide round-trip and idempotent upsert by campaignId"): Integration test (`tests/integration/campaignGuides.integration.test.ts`) verifies `saveCampaignGuide` + `loadCampaignGuide` round-trips chapters and sections by `campaignId`.
- [x] T1.2 (task E1, scenario: "Loading a guide for a campaign with no guide document"): Integration test verifies `loadCampaignGuide` returns `null` when no guide exists for `campaignId`.
- [x] T1.3 (task E1, scenario: "Guide round-trip and idempotent upsert by campaignId"): Integration test verifies saving twice for the same `campaignId` updates in place and leaves `countDocuments({ campaignId }) === 1` (enforced by unique `{ campaignId: 1 }` index).
- [x] T1.4 (task E1, scenario: "Campaign deletion cascades to campaignGuides"): Integration test + unit test (`tests/unit/lib/storage/campaignRepo.test.ts`) verify `deleteCampaign(id, userId)` removes the `campaignGuides` document so `loadCampaignGuide(id)` returns `null`.
- [x] T1.5 (task E1, scenario: "Valid sections at boundary limits are accepted"): Unit test (`tests/unit/utils/campaignGuide.test.ts`) verifies `validateChapterSections` / `validateGuideChapters` accepts 60 sections in a chapter with `title.length === 200` and `text.length === 5000` across all valid `CHAPTER_SECTION_KINDS`.
- [x] T1.6 (task E1, scenario: "Oversized or invalid sections are rejected without writing"): Data-driven unit test (`it.each` in `tests/unit/utils/campaignGuide.test.ts`) verifies rejection of `title` > 200 chars, `text` > 5000 chars, empty/non-string `text`, unknown `kind`, and 61 sections in a chapter.
- [x] T1.7 (task E1, scenario: "Oversized or invalid sections are rejected without writing"): Integration test (`tests/integration/campaignGuides.integration.test.ts`) verifies `saveCampaignGuide` rejects invalid/oversized sections and writes zero documents to `campaignGuides`.

### Task E2 — Template list/detail projection split & copy-route section splitting

- [x] T2.1 (task E2, scenario: "Listing global templates strips chapter sections"): Unit test (`tests/unit/lib/storage/campaignTemplateRepo.test.ts`) verifies `loadGlobalCampaignTemplates()` passes projection `{ "chapters.sections": 0 }` and returns templates without `sections`.
- [x] T2.2 (task E2, scenario: "Loading a single global template by id retains chapter sections"): Unit test (`tests/unit/lib/storage/campaignTemplateRepo.test.ts`) verifies `loadGlobalCampaignTemplateById(id)` returns full `TemplateChapter` objects with `sections` intact.
- [x] T2.3 (task E2, scenario: "Catalog list projection keeps payload bounded"): Unit/integration verification confirms `GET /api/campaigns/global` omits `chapters.sections` from returned template payloads.
- [x] T2.4 (task E2, scenario: "Copying a template with sections splits them into campaignGuides"): Unit test (`tests/unit/api/campaigns/global.id.copy.route.test.ts`) verifies `POST /api/campaigns/global/[id]/copy` calls `saveCampaignGuide` once with entries keyed by the newly generated chapter UUIDs.
- [x] T2.5 (task E2, scenario: "Copying a template with sections splits them into campaignGuides"): Unit test verifies `Campaign.chapters` in the `201` response and `saveCampaign` call never carry a `sections` field.
- [x] T2.6 (task E2, scenario: "Copying a template with sections splits them into campaignGuides"): Unit test verifies chapters without sections are omitted from the saved `campaignGuides.chapters` array.
- [x] T2.7 (task E2, scenario: "Copying a template with no sections or only empty section arrays writes no guide"): Data-driven unit test (`it.each` for omitted `sections` and `sections: []`) verifies `saveCampaignGuide` is not called and `201` is returned.
- [x] T2.8 (task E2, scenario: "Guide write failure during copy rolls back campaign creation"): Unit test verifies that when `saveCampaignGuide` rejects, `deleteCampaign` is invoked to roll back the campaign and the route returns `500`.

### Task E3 — DM-only `GET /api/campaigns/[id]/guide` route

- [x] T3.1 (task E3, scenario: "Access control by caller role and membership status"): Data-driven integration test (`it.each` in `tests/integration/campaigns/guide.integration.test.ts`) verifies unauthenticated -> `401`; non-member, invited, declined, removed, and active player -> `404`; active DM -> `200`.
- [x] T3.2 (task E3, scenario: "Guide route 404 error body leaks no guide metadata"): Integration test asserts every `404` response body is strictly `{ error: 'Campaign not found' }` with no guide text or metadata.
- [x] T3.3 (task E3, scenario: "Access control by caller role and membership status"): Integration test verifies the active DM receives `{ chapters }` containing sections in their stored order.
- [x] T3.4 (task E3, scenario: "Campaign with no guide returns empty chapters array"): Integration test verifies `GET /api/campaigns/[id]/guide` returns `200 { chapters: [] }` when no `campaignGuides` document exists.
- [x] T3.5 (task E3, scenario: "Orphaned guide entries for deleted chapters are omitted"): Integration test deletes a chapter via `PATCH /api/campaigns/[id]` and verifies its guide entry is omitted from `GET /api/campaigns/[id]/guide`.
- [x] T3.6 (task E3, scenario: "Copied campaign GET and list responses contain no sections"): End-to-end integration test seeds a `GLOBAL` template with sections, copies it via `POST /api/campaigns/global/[id]/copy`, asserts neither `GET /api/campaigns/[id]` nor `GET /api/campaigns` JSON contains `"sections"`, and confirms `GET /api/campaigns/[id]/guide` returns the sections keyed by the new chapter IDs.

### Task E4 — Shared `postSceneMessage` helper & `SceneFeedItem` line breaks

- [x] T4.1 (task E4, scenario: "Shared postSceneMessage posts group-visible scene messages with or without attachmentId"): Unit test (`tests/unit/utils/sceneMessages.test.ts`) verifies `postSceneMessage(id, null, caption)` POSTs `{ kind: 'scene', text: caption, visibility: { scope: 'group' } }` with no `attachmentId`.
- [x] T4.2 (task E4, scenario: "Shared postSceneMessage posts group-visible scene messages with or without attachmentId"): Unit test verifies `postSceneMessage(id, 'att-1', caption)` includes `attachmentId: 'att-1'`.
- [x] T4.3 (task E4, scenario: "Shared postSceneMessage posts group-visible scene messages with or without attachmentId"): Unit test verifies non-OK responses return the server's `error` field or the default fallback message; existing `tests/unit/components/SceneComposer.test.tsx` continues passing unchanged.
- [x] T4.4 (task E4, scenario: "SceneFeedItem preserves paragraph breaks in caption text"): Unit test (`tests/unit/components/SceneFeedItem.test.tsx`) verifies the rendered caption `<p>` has class `whitespace-pre-wrap`.

### Task E5 — Lifted `CampaignRoleProvider`, DM-only `Guide` tab & Chapter Guide UI

- [x] T5.1 (task E5, scenario: "CampaignRoleProvider deduplicates membership lookups across children"): Unit test (`tests/unit/hooks/useIsDM.test.tsx`) verifies mounting multiple `useIsDM(id)` consumers inside `CampaignRoleProvider` issues only one `/api/campaigns/<id>/members/me` fetch and standalone `useIsDM(id)` outside the provider still fetches normally.
- [x] T5.2 (task E5, scenario: "Guide tab visibility based on DM role"): Unit tests (`tests/unit/campaignLayoutNav.test.tsx` & `tests/unit/components/CampaignLayout.test.tsx`) verify `Guide` tab renders with `href="/campaigns/<id>/guide"` and active pill highlight on `/campaigns/<id>/guide` when `isDM` is `true`, and is hidden when `isDM` is `false`.
- [x] T5.3 (task E5, scenario: "CampaignRoleProvider deduplicates membership lookups across children"): Existing `CampaignLayout.test.tsx` assertions confirm `SessionControl` continues receiving only `{ campaignId }` (`T9`) and `CampaignLayout` makes a single `/api/campaigns/<id>` fetch (`TC-3.10`).
- [x] T5.4 (task E5, scenario: "Chapter navigation, header, and active chapter update"): Component test (`tests/unit/components/ChapterGuide.test.tsx`) verifies `ChapterGuide` opens on `campaign.currentChapterId`.
- [x] T5.5 (task E5, scenario: "Chapter navigation, header, and active chapter update"): Component test verifies fallback to the first chapter when `currentChapterId` is missing or unknown.
- [x] T5.6 (task E5, scenario: "Chapter navigation, header, and active chapter update"): Component test verifies navigating across all campaign chapters with `Next chapter`, `Previous chapter` (disabled at first/last bounds), and `<select aria-label="Chapter">`.
- [x] T5.7 (task E5, scenario: "Chapter navigation, header, and active chapter update"): Component test verifies chapter header displays `title`, `levelRange`, `location`, and `description`.
- [x] T5.8 (task E5, scenario: "Chapter navigation, header, and active chapter update"): Component test verifies `Current chapter` badge appears on the active chapter and clicking `Make current chapter` on another chapter PATCHes `/api/campaigns/<id>` with `{ currentChapterId }`.
- [x] T5.9 (task E5, scenario: "Section kind rendering and empty chapter state"): Component test verifies `read-aloud` and `handout` blocks render `data-testid="guide-section"`, `data-kind`, and `Push to players`, while `dm-notes` renders a `DM only` marker and no push button.
- [x] T5.10 (task E5, scenario: "Section kind rendering and empty chapter state"): Component test verifies section body text has class `whitespace-pre-wrap`.
- [x] T5.11 (task E5, scenario: "Section kind rendering and empty chapter state"): Component test verifies chapters without guide sections (including campaigns returning `{ chapters: [] }`) still render the chapter header and an empty-state note.
- [x] T5.12 (task E5, scenario: "Push to players state transitions and resend cooldown"): Component test verifies clicking `Push to players` on both `read-aloud` and `handout` sections calls `postSceneMessage` with `{ kind: 'scene', text, visibility: { scope: 'group' } }` to `/api/campaigns/<id>/messages`.
- [x] T5.13 (task E5, scenario: "Push to players state transitions and resend cooldown"): Component test (using Jest fake timers) verifies button transitions `Push to players` -> `Sending…` (disabled) -> `Sent ✓` (disabled during cooldown) -> `Resend` (enabled) and clicking `Resend` issues a second POST.
- [x] T5.14 (task E5, scenario: "Push to players state transitions and resend cooldown"): Component test verifies push failure displays a `role="alert"` error message and a working `Retry` button.
- [x] T5.15 (task E5, scenario: "Unmounting GuideSectionBlock during resend cooldown causes no state update errors"): Component test verifies unmounting `GuideSectionBlock` during the `Sent ✓` cooldown clears the pending timeout cleanly with no console errors.
- [x] T5.16 (task E5, scenario: "Non-DM or 404 guide response redirects to campaign page"): Component test verifies that when `GET /api/campaigns/<id>/guide` returns `404`, no sections are rendered and `router.replace('/campaigns/<id>')` is called.
