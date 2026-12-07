Only record what the proposal does not already say; see `openspec/changes/campaign-chapter-guide/proposal.md` for user-level goals, non-goals, product risks, and resolved questions.

## Context

- **Storage architecture:** Follows the per-domain repository pattern (`lib/storage/*Repo.ts` wrapped in `runStorageOp`) documented in `docs/storage-refactor-plan.md`, using `getDatabase()` from `lib/db.ts`.
- **Auth & access patterns:** Campaign routes use `withAuthAndParams` (`lib/middleware.ts`) and `assertCampaignAccess(campaignId, userId)` (`lib/utils/campaign.ts`). DM-only mutations (`PATCH`/`DELETE` in `app/api/campaigns/[id]/route.ts`) reject non-DMs with `404 { error: 'Campaign not found' }`.
- **Template copy & rollback:** `app/api/campaigns/global/[id]/copy/route.ts` persists the new `Campaign`, then creates membership and encounters inside a `try/catch` that calls `campaignRepo.deleteCampaign(campaign.id, auth.userId)` on failure.
- **Scene push & feed:** `lib/components/SceneComposer.tsx` owns `postSceneMessage()` targeting `POST /api/campaigns/[id]/messages` (`kind: 'scene'`, `visibility: { scope: 'group' }`, text limit 5000 chars). `lib/components/SceneFeedItem.tsx` renders `message.text` without `whitespace-pre-wrap`.
- **Layout & DM hook:** `app/campaigns/[id]/layout.tsx` renders the header (`SessionControl`), sub-nav tabs, `{children}`, and `CampaignChat`. `lib/hooks/useIsDM.ts` fetches `/api/campaigns/[id]/members/me` and is currently called inside `SessionControl` (which appears both in `CampaignLayout` and `app/campaigns/[id]/sessions/page.tsx`). `tests/unit/components/CampaignLayout.test.tsx` asserts `SessionControl` receives only `{ campaignId }` (`T9`) and `CampaignLayout` performs a single campaign fetch (`TC-3.10`).

## Goals / Non-Goals

See proposal for feature goals and out-of-scope non-goals. Additional technical goals:

- **Zero modification to campaign read/write contracts:** `Campaign`, `CampaignChapter`, `sanitizeChapters`, `GET/POST/PATCH /api/campaigns*`, `GET /api/campaigns/[id]/stream`, and `CampaignEditor` remain untouched.
- **Reusable interfaces for #847:** Export `CHAPTER_SECTION_KINDS`, `ChapterSectionKind`, `ChapterSection`, `TemplateChapter`, `CHAPTER_SECTION_LIMITS`, and validation helpers so Part B (`adventure-importer`) consumes them without duplicating rules.
- **No duplicate `/members/me` requests on campaign navigation:** Resolve DM status once per campaign layout mount and share it across the nav, `SessionControl`, and child pages via React context.

## Decisions

### Decision 1: Separate `campaignGuides` collection, types, unique index, and cascade delete

- **Chosen:** Store per-campaign chapter sections in a new MongoDB collection `campaignGuides` (one document per campaign: `{ id, campaignId, chapters: [{ chapterId, sections }], createdAt, updatedAt }`), accessed via `lib/storage/campaignGuideRepo.ts` (`loadCampaignGuide`, `saveCampaignGuide` using `runStorageOp`, upserting by `campaignId` and stripping `_id`). Add a unique index `{ campaignId: 1 }` in `lib/db.ts` (`initializeDatabase`, using the existing try/catch `"already exists"` pattern) and add `db.collection("campaignGuides").deleteMany({ campaignId: id })` to `deleteCampaign` in `lib/storage/campaignRepo.ts`. Add `CHAPTER_SECTION_KINDS`, `ChapterSectionKind`, `ChapterSection`, `TemplateChapter`, and `CampaignGuide` to `lib/types.ts`, updating `CampaignTemplate.chapters` to `TemplateChapter[]` while leaving `CampaignChapter` and `Campaign` unchanged.
- **Alternatives considered:**
  1. *Embed `sections` in `campaign.chapters` and redact per route:* Requires auditing every campaign route/stream, updating `sanitizeChapters`, and risking `CampaignEditor` round-trip data loss; fails open if a future route forgets redaction.
  2. *Resolve at read time from `campaign.templateId`:* Fragile when DMs rename/reorder/delete chapters and breaks snapshot semantics if a template is re-imported or deleted.
- **Rationale / trade-offs:** Separate storage fails closed by construction, preserves snapshot independence, and costs one small repo, one copy-route write, and one cascade-delete line.
- **Proposal element addressed:** Data model & persistence (`campaignGuides` collection, repo, unique index, cascade delete).
- **Requirements and testability:**
  - *Functional:* Round-trip load/save, upsert idempotency (single doc per `campaignId`), `null` when missing, cascade delete removes guide. Spec: `chapter-guide` -> "Campaign guide persistence and cascade deletion".
  - *Non-functional:* Unique index enforces 1:1 `campaignId` cardinality; `runStorageOp` routes telemetry/error handling through the shared storage seam. Spec: NFAC Reliability & Storage.

### Decision 2: Exported section limits and backend validation helper

- **Chosen:** Export `CHAPTER_SECTION_LIMITS = { titleMaxLength: 200, textMaxLength: 5000, maxPerChapter: 60 } as const` and a pure backend validation function `validateGuideChapters(chapters)` (plus `validateChapterSections(sections)`) in `lib/utils/campaignGuide.ts`. Enforce validation inside `saveCampaignGuide()` before writing to MongoDB, throwing a descriptive error if any section has an invalid `kind`, missing/empty/oversized `text` (`> 5000`), oversized `title` (`> 200`), or more than `60` sections in a chapter.
- **Alternatives considered:** Relying solely on #847's CLI zod schema with no backend guard.
- **Rationale / trade-offs:** Enforcing limits in `saveCampaignGuide()` protects MongoDB and scene-push compatibility (5000-char scene message cap) regardless of caller, while sharing the exact constants with #847 avoids drift.
- **Proposal element addressed:** Backend limit enforcement and shared validation constants.
- **Requirements and testability:**
  - *Functional:* Accepts valid sections up to boundary limits (`title === 200`, `text === 5000`, `60` sections); rejects invalid `kind`, `title > 200`, `text > 5000`, or `> 60` sections without writing to MongoDB. Spec: `chapter-guide` -> "Backend enforcement of chapter section limits".
  - *Non-functional:* Prevents oversized documents and guarantees every stored section fits within the 5000-character scene-message limit.

### Decision 3: Template list-all vs get-one projection split

- **Chosen:** Update `loadGlobalCampaignTemplates()` in `lib/storage/campaignTemplateRepo.ts` to apply projection `{ "chapters.sections": 0 }` so `GET /api/campaigns/global` returns lean catalog metadata without section text. Keep `loadGlobalCampaignTemplateById()` unprojected so `POST /api/campaigns/global/[id]/copy` receives full `TemplateChapter` data including `sections`.
- **Alternatives considered:** Returning full `sections` in `GET /api/campaigns/global`.
- **Rationale / trade-offs:** Prevents catalog listing responses from growing to megabytes as adventures with multi-chapter guides are imported, without changing the template schema or breaking the copy flow.
- **Proposal element addressed:** List-all vs get-one template retrieval split.
- **Requirements and testability:**
  - *Functional:* `loadGlobalCampaignTemplates()` omits `sections` from every chapter; `loadGlobalCampaignTemplateById()` returns `sections` intact. Spec: `chapter-guide` -> "Global template list omits sections while detail preserves them".
  - *Non-functional:* Keeps `GET /api/campaigns/global` payload bounded as guide content scales (Spec: NFAC Performance).

### Decision 4: Template copy route splits sections inside the rollback block

- **Chosen:** In `app/api/campaigns/global/[id]/copy/route.ts`, destructure `const { sections, ...chapterFields } = ch` while assigning each chapter a fresh `randomUUID()`, ensuring `Campaign.chapters` never contains `sections`. Collect `{ chapterId: newId, sections }` only for chapters where `Array.isArray(sections) && sections.length > 0`. Inside the existing `try` block (after `addMember`), if at least one chapter has non-empty sections, call `saveCampaignGuide({ id: randomUUID(), campaignId: campaign.id, chapters: guideChapters, createdAt: now, updatedAt: now })`. Templates with no sections or only empty `sections: []` arrays skip `saveCampaignGuide`. Any error from `saveCampaignGuide` falls into the existing `catch` rollback (`deleteCampaign`) and returns `500`.
- **Alternatives considered:** Writing `campaignGuides` outside the rollback block or writing an empty guide document for all templates.
- **Rationale / trade-offs:** Reusing the rollback block guarantees atomic cleanup on guide write/validation failure, and skipping empty guides avoids polluting `campaignGuides` for the 50 existing templates.
- **Proposal element addressed:** Copy route section splitting and rollback behavior.
- **Requirements and testability:**
  - *Functional:* Splits non-empty sections into one `campaignGuides` doc keyed by new chapter UUIDs; strips `sections` from `201` campaign response; omits chapters without sections; skips `saveCampaignGuide` when no chapter has non-empty sections; rolls back and returns `500` on guide save error. Spec: `chapter-guide` -> "Template copy splits chapter sections into campaign guide".
  - *Non-functional:* No orphaned campaign documents on partial failure; by-construction absence of `sections` on `campaigns` documents.

### Decision 5: DM-only `GET /api/campaigns/[id]/guide` route with orphan filtering

- **Chosen:** Create `app/api/campaigns/[id]/guide/route.ts` wrapped in `withAuthAndParams<{ id: string }>`. Call `assertCampaignAccess(id, auth.userId)`; if it returns a `NextResponse`, return it. If `role !== 'dm'`, return `NextResponse.json({ error: 'Campaign not found' }, { status: 404 })` (matching `PATCH`/`DELETE` in `app/api/campaigns/[id]/route.ts`). Load the guide via `loadCampaignGuide(id)`. If `null`, return `200 { chapters: [] }`. Otherwise filter `guide.chapters` to entries whose `chapterId` exists in `new Set(campaign.chapters.map(c => c.id))` and return `200 { chapters }` preserving stored order. Return `500 { error: 'Failed to fetch campaign guide' }` on unexpected errors.
- **Alternatives considered:** Returning `403` for players or `404` when no guide document exists.
- **Rationale / trade-offs:** Returning `404` for all non-DMs (player, invited, declined, removed, outsider) matches existing DM-only routes and avoids leaking campaign existence or guide presence; returning `200 { chapters: [] }` for a DM with no guide cleanly distinguishes "authorized DM, no guide" from "unauthorized (`404`)".
- **Proposal element addressed:** DM-only guide API route and orphan skipping.
- **Requirements and testability:**
  - *Functional:* Role matrix (`401` unauthenticated; `404` outsider/invited/declined/removed/player; `200` DM), `{ chapters: [] }` when no guide exists, deleted chapters omitted, regression test confirming `GET /api/campaigns/[id]` and `GET /api/campaigns` contain no `sections`. Spec: `chapter-guide` -> "DM-only guide retrieval endpoint" and "No leakage of guide sections through existing campaign routes".
  - *Non-functional:* Fails closed by construction; no guide data in error responses (Spec: NFAC Security).

### Decision 6: Shared `postSceneMessage` helper and `whitespace-pre-wrap` scene caption

- **Chosen:** Move `postSceneMessage(campaignId: string, attachmentId: string | null, caption: string)` from `lib/components/SceneComposer.tsx` into `lib/utils/sceneMessages.ts` unchanged (POSTing `{ kind: 'scene', ...(attachmentId ? { attachmentId } : {}), text: caption, visibility: { scope: 'group' } }` to `/api/campaigns/${encodeURIComponent(campaignId)}/messages`, returning `{ message }` or `{ error }`). Import it in both `SceneComposer.tsx` and `GuideSectionBlock.tsx`. Add `whitespace-pre-wrap` to the `<p>` rendering `message.text` in `lib/components/SceneFeedItem.tsx`.
- **Alternatives considered:** Duplicating fetch logic in `GuideSectionBlock` or creating a new guide-push API route.
- **Rationale / trade-offs:** Zero duplication, reuses the existing DM-gated scene message endpoint and SSE broadcast, and ensures pushed multi-paragraph read-aloud/handout blocks keep their paragraph breaks in chat.
- **Proposal element addressed:** Shared scene-push helper and preserved line breaks in `SceneFeedItem`.
- **Requirements and testability:**
  - *Functional:* `postSceneMessage` unit tests (with/without `attachmentId`, error fallback); `SceneFeedItem` renders caption with `whitespace-pre-wrap`; existing `SceneComposer` tests stay green. Spec: `chapter-guide` -> "Shared scene message posting and paragraph-break rendering".

### Decision 7: Lifted `CampaignRoleContext` / `CampaignRoleProvider` for `useIsDM` and DM-only `Guide` tab

- **Chosen:** Introduce a lightweight `CampaignRoleContext` and `CampaignRoleProvider` in `lib/hooks/useIsDM.ts` (keeping a single cohesive module). `CampaignRoleProvider` accepts `{ campaignId, children }`, runs the internal DM-membership fetch hook once for `campaignId`, and provides `{ campaignId, isDM, loading, error }`. `useIsDM(campaignId)` checks `useContext(CampaignRoleContext)`: if a provider exists with matching `campaignId`, it returns the context value directly without issuing a fetch; otherwise it falls back to the existing standalone fetch hook. `app/campaigns/[id]/layout.tsx` wraps its content in `CampaignRoleProvider` (via an inner shell or helper component consuming `useIsDM(id)`) and conditionally renders the `Guide` tab (`{ label: 'Guide', href: `/campaigns/${id}/guide` }`) only when `isDM` is `true`. `SessionControl` continues taking only `{ campaignId }`.
- **Alternatives considered:**
  1. Calling `useIsDM(id)` directly in `CampaignLayout` without context (triggers duplicate `/members/me` fetches alongside `SessionControl` and child pages).
  2. Passing `isDM` as a prop to `SessionControl` (breaks `T9` prop contract and still duplicates fetches on child pages like `/sessions` and `/guide`).
- **Rationale / trade-offs:** Eliminates duplicate network calls across layout, `SessionControl`, and child pages, preserves `SessionControl`'s exact prop interface (`T9`), and keeps `useIsDM` backwards-compatible for standalone consumers and tests.
- **Proposal element addressed:** Lifted `useIsDM` and DM-only `Guide` navigation tab.
- **Requirements and testability:**
  - *Functional:* `Guide` tab renders with `href="/campaigns/<id>/guide"` and active pill styling when `isDM` is `true`, and is absent when `isDM` is `false`; `SessionControl` receives only `{ campaignId }`; `CampaignRoleProvider` issues only one `/members/me` fetch even with multiple `useIsDM` consumers mounted. Spec: `chapter-guide` -> "DM-only Guide navigation tab and shared role context".
  - *Non-functional:* No duplicate `/members/me` calls within `CampaignLayout` (Spec: NFAC Performance).

### Decision 8: Chapter Guide page and section blocks

- **Chosen:**
  - `app/campaigns/[id]/guide/page.tsx`: thin client page mirroring sibling campaign sub-pages (`ProtectedRoute`, `useParams<{ id: string }>()`, renders `<ChapterGuide campaignId={id} />`).
  - `lib/components/ChapterGuide/ChapterGuide.tsx`: fetches `GET /api/campaigns/[id]` and `GET /api/campaigns/[id]/guide` in parallel.
    - **Non-DM / `404` handling:** If `GET /api/campaigns/[id]/guide` returns `404` (or `useIsDM` settles to `false`), redirect to `/campaigns/${campaignId}` via `router.replace(...)` without rendering guide content.
    - **Chapter navigation (Option A — all campaign chapters, guides optional):** Lists all `campaign.chapters` sorted by `order` in `<select aria-label="Chapter">`, plus `Previous chapter` / `Next chapter` buttons (disabled at bounds). Initializes selection to `campaign.currentChapterId` if present in `chapters`, otherwise falls back to the first chapter. If `campaign.chapters` is empty, shows `"Guide not available."`.
    - **Active chapter control:** Displays `"Current chapter"` badge when the viewed chapter equals `campaign.currentChapterId`, otherwise renders a `"Make current chapter"` button that calls `PATCH /api/campaigns/[id]` with `{ currentChapterId }` and updates local state (showing an inline error alert on failure).
    - **Header & empty chapter state:** Shows chapter `title`, `levelRange`, `location`, and `description`. When the selected chapter has no sections (or the campaign has `{ chapters: [] }`), shows the chapter header plus a clear note that this chapter has no guide content (and `"Guide not available."` when the campaign has no guide chapters at all or no chapters).
  - `lib/components/ChapterGuide/GuideSectionBlock.tsx`: renders each section with `data-testid="guide-section"`, `data-kind={section.kind}`, optional title, and body text using `whitespace-pre-wrap`.
    - `read-aloud` and `handout`: distinct boxed card (with kind label such as "Read aloud" / "Handout") and push button using `postSceneMessage(campaignId, null, section.text)`. Local per-block button state machine:
      - `idle`: label `"Push to players"` (enabled)
      - `sending`: label `"Sending…"` (disabled)
      - `sent-cooldown`: label `"Sent ✓"` (disabled for a short cooldown, default `2000ms`, cleaned up on unmount)
      - `sent-ready`: label `"Resend"` (enabled; clicking triggers another `postSceneMessage` cycle)
      - `error`: inline `role="alert"` error message + `"Retry"` button (enabled)
    - `dm-notes`: muted panel labelled `"DM only"` with no push button.
- **Alternatives considered:**
  - Showing `"Guide not available."` inline on `404` instead of redirecting (rejected per user decision: redirecting non-DMs back to `/campaigns/[id]` is cleaner UX when someone follows a shared link).
  - Restricting the chapter picker to only chapters that have guide sections (rejected per user decision: Option A keeps chapter navigation and `"Make current chapter"` consistent because guides are optional per chapter).
- **Proposal element addressed:** Chapter Guide page, chapter controls, section rendering, handout/read-aloud push state machine, and non-DM redirect.
- **Requirements and testability:**
  - *Functional:* All chapter navigation, header display, kind-specific rendering, push state transitions (`Push to players` -> `Sending…` -> `Sent ✓` -> `Resend`, plus `Retry` on failure), `Make current chapter` PATCH, empty-chapter state, and `404` redirect to `/campaigns/[id]`. Spec: `chapter-guide` -> "Chapter Guide UI and scene push workflow".

## Risks / Trade-offs

See proposal for product/security risks. Technical trade-offs:

- **Cooldown timer in unit tests:** The short `Sent ✓` -> `Resend` cooldown uses `setTimeout` (`DEFAULT_RESEND_COOLDOWN_MS = 2000`, cleaned up on unmount); unit tests should use Jest fake timers (`jest.useFakeTimers()`) to verify both the disabled `Sent ✓` window and the re-enabled `Resend` transition deterministically without flakiness.
- **`CampaignLayout` existing tests:** Existing tests (`tests/unit/components/CampaignLayout.test.tsx`, `tests/unit/campaignLayoutNav.test.tsx`) mock `SessionControl` and assert `global.fetch` calls (`TC-3.10`). Wrapping `CampaignLayout` with `CampaignRoleProvider` means those tests should mock `@/lib/hooks/useIsDM` (or provide a controlled `CampaignRoleProvider` / `useIsDM` mock) so `TC-3.10` remains focused on campaign fetches while dedicated tests cover DM vs non-DM `Guide` tab rendering and context deduplication.
- **Next.js 16 App Router conventions:** Before implementing routes/pages during `apply`, consult `node_modules/next/dist/docs/` as required by `AGENTS.md` (e.g., async `params` handling in route handlers and `useRouter`/`useParams` in client pages).

## Rollback / Mitigation

- **Trigger:** Guide route auth regression, copy-route regression breaking existing template copies, or layout/nav regression affecting campaign pages.
- **Steps:** Revert the PR merge commit on `main`. Because `Campaign`, `CampaignChapter`, and all existing routes are unchanged, rollback is a clean code revert with no schema rollback required for existing collections.
- **Data migration:** The new `campaignGuides` collection and its `{ campaignId: 1 }` index are purely additive; leftover documents in `campaignGuides` do not affect existing code if reverted and can be dropped safely (`db.campaignGuides.drop()`) if permanently abandoned.
- **Verification after rollback:** Run `npm run typecheck`, `npm run lint`, `npm run test:unit`, and verify `POST /api/campaigns/global/[id]/copy` and `GET /api/campaigns/[id]` succeed for existing templates.

## Operational Blocking Policy

- **If CI checks (including quality gates and coverage) fail:** Block merge immediately; diagnose the root cause and fix it in the change worktree before re-pushing. Never waive, skip, lower thresholds, or bypass pre-commit/CI gates (`--no-verify` is prohibited).
- **If security checks fail:** Block merge immediately; treat any auth bypass, `sections` leak, injection vector, or secret/adventure-text exposure as a release blocker and remediate before proceeding.
- **If required reviews are blocked/stale:** Address every review finding and ensure every review thread is resolved before merging. Enable auto-merge only after review checks report zero findings and zero unresolved threads (never `--admin`).
- **Escalation path and timeout:** Allow at most two fix iterations per failing check or review cycle; if still failing or if a gate conflicts with requirements, pause and escalate to the user with exact failure evidence.

## Open Questions

See proposal — no unresolved technical or product questions remain.

## Traceability

- Proposal "Data model & validation" -> Decision 1, Decision 2 -> Spec: Campaign guide persistence and cascade deletion; Backend enforcement of chapter section limits -> Tasks: E1
- Proposal "Persistence & template list/detail split" -> Decision 1, Decision 3 -> Spec: Campaign guide persistence and cascade deletion; Global template list omits sections while detail preserves them; Non-functional performance — bounded catalog list payload -> Tasks: E1, E2
- Proposal "Copy route splits sections" -> Decision 4 -> Spec: Template copy splits chapter sections into campaign guide; No leakage of guide sections through existing campaign routes -> Tasks: E2
- Proposal "DM-only guide route" -> Decision 5 -> Spec: DM-only guide retrieval endpoint; No leakage of guide sections through existing campaign routes; Non-functional security — no guide metadata in error responses -> Tasks: E3
- Proposal "Scene push sharing" -> Decision 6 -> Spec: Shared scene message posting and paragraph-break rendering -> Tasks: E4
- Proposal "DM role context, layout nav & Guide UI" -> Decision 7, Decision 8 -> Spec: DM-only Guide navigation tab and shared role context; Chapter Guide UI and scene push workflow; Non-functional reliability — clean UI timer teardown -> Tasks: E5
