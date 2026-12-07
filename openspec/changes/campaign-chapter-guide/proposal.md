## GitHub Issues

#846

## Why

- **Problem statement:** A campaign chapter currently carries only `title`, `description`, `levelRange`, `location`, and `order`. A DM running a campaign from a template has nowhere in the app to read chapter read-aloud blocks, private DM notes, or handouts, and no one-click way to push read-aloud or handout text to players in chat.
- **Why now / impact:** This is Part A of the adventure-import pipeline and unblocks #847 (Adventure importer CLI), which consumes the `ChapterSection` and `TemplateChapter` types and shared validation limits. Delivering the Chapter Guide first lets DMs run adventures chapter-by-chapter directly inside the app while keeping DM-only adventure content out of player-visible campaign payloads.
- **Current vs desired behavior:**
  - *Current:* `CampaignTemplate.chapters` stores `CampaignChapter[]` with no sections. `POST /api/campaigns/global/[id]/copy` spreads `...ch` onto each copied `CampaignChapter`, and `GET /api/campaigns/[id]` returns the full `Campaign` document to every active campaign member. `SceneFeedItem` renders scene captions without `whitespace-pre-wrap`, collapsing paragraph breaks. `CampaignLayout` shows six tabs and does not gate any tab by DM role; `SessionControl` independently calls `useIsDM(campaignId)`.
  - *Desired:* `CampaignTemplate.chapters` supports optional structured `sections` (`read-aloud`, `dm-notes`, `handout`) via `TemplateChapter`, while `CampaignChapter` and `Campaign` remain unchanged. Copying a template strips `sections` off campaign chapters and writes them to a dedicated `campaignGuides` collection keyed by the new chapter UUIDs (only when non-empty sections exist). `GET /api/campaigns/global` projects out `chapters.sections` to keep the catalog payload lean, while `loadGlobalCampaignTemplateById()` preserves them for copy. A new DM-only `GET /api/campaigns/[id]/guide` endpoint returns guide chapters (skipping deleted/orphaned chapter IDs) and returns `404` to all non-DMs. A DM-only `Guide` tab (via lifted `CampaignRoleContext`) opens `/campaigns/[id]/guide`, where the DM navigates all campaign chapters, updates `currentChapterId`, views DM-only notes, and pushes `read-aloud` and `handout` blocks to group chat as scene messages with preserved line breaks.
- **Constraints, assumptions, edge cases:**
  - **No leak by construction:** `CampaignChapter`, `Campaign`, `sanitizeChapters`, campaign GET/list/POST/PATCH, and the SSE stream are unchanged so guide text cannot leak through existing campaign routes or be clobbered by `CampaignEditor` saves.
  - **Global template visibility:** Campaign templates are `GLOBAL`, so the guide route provides by-construction separation from campaign APIs/UI rather than an access-control boundary against users browsing global templates.
  - **Public repository:** No commercial adventure prose, connection strings, or credentials may appear in code, tests, docs, PRs, or commit messages.
  - **Backend limit enforcement:** Section limits (`title <= 200` chars, `text <= 5000` chars matching the scene-message limit, `<= 60` sections per chapter) are exported as shared constants and enforced on the backend when validating/saving guide documents, and reused by #847.
  - **Edge cases:**
    - Templates with no sections or only empty `sections: []` arrays produce no `campaignGuides` document; `GET /api/campaigns/[id]/guide` returns `200 { chapters: [] }`.
    - Chapters deleted in `CampaignEditor` after copy have their orphaned guide entries omitted by `GET /api/campaigns/[id]/guide`.
    - Chapters without guide content remain navigable on `/campaigns/[id]/guide` (guides are optional per chapter) and display their header with an empty-state note.
    - Non-DM users navigating directly to `/campaigns/[id]/guide` receive `404` from the guide route and are redirected to `/campaigns/[id]`.
    - Campaign deletion cascades to remove the corresponding `campaignGuides` document.

## Scope

### In Scope

- Add `CHAPTER_SECTION_KINDS`, `ChapterSectionKind`, `ChapterSection`, `TemplateChapter`, and `CampaignGuide` types in `lib/types.ts` (updating `CampaignTemplate.chapters` to `TemplateChapter[]`; leaving `Campaign` and `CampaignChapter` unchanged).
- Export shared section validation constants (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter) and backend validation helper (reusable by #847) and enforce them on backend guide writes.
- Create `lib/storage/campaignGuideRepo.ts` (`loadCampaignGuide`, `saveCampaignGuide` using `runStorageOp`), add unique index `{ campaignId: 1 }` on `campaignGuides` in `lib/db.ts`, and add `campaignGuides` to the cascade delete in `lib/storage/campaignRepo.ts`.
- Split list-all vs get-one in `lib/storage/campaignTemplateRepo.ts`: project out `chapters.sections` in `loadGlobalCampaignTemplates()` while keeping full chapters in `loadGlobalCampaignTemplateById()`.
- Update `app/api/campaigns/global/[id]/copy/route.ts` to strip `sections` from copied `CampaignChapter`s and write one `campaignGuides` document keyed by the new chapter UUIDs inside the existing rollback `try` block (skipping when no chapter has non-empty sections).
- Create DM-only `GET /api/campaigns/[id]/guide` (`app/api/campaigns/[id]/guide/route.ts`) enforcing `assertCampaignAccess` + `role === 'dm'` (`404 { error: 'Campaign not found' }` for all non-DMs), omitting orphaned chapters, and returning `{ chapters: [] }` when no guide document exists.
- Extract `postSceneMessage` from `lib/components/SceneComposer.tsx` into `lib/utils/sceneMessages.ts` and add `whitespace-pre-wrap` to the scene caption in `lib/components/SceneFeedItem.tsx`.
- Lift DM role resolution cleanly via a lightweight `CampaignRoleContext` / `CampaignRoleProvider` in `app/campaigns/[id]/layout.tsx` (calling `useIsDM` once and preserving standalone fallback in `lib/hooks/useIsDM.ts`), and add the DM-only `Guide` tab linking to `/campaigns/[id]/guide`.
- Build `/campaigns/[id]/guide` (`app/campaigns/[id]/guide/page.tsx`) with `lib/components/ChapterGuide/ChapterGuide.tsx` and `lib/components/ChapterGuide/GuideSectionBlock.tsx`: chapter dropdown + Prev/Next across all campaign chapters, "Make current chapter" (`PATCH /api/campaigns/[id]`), chapter header, plain `whitespace-pre-wrap` section blocks (`read-aloud`, `handout`, `dm-notes` with DM-only marker), Push to players on `read-aloud` and `handout` (`Push to players` -> `Sending…` -> `Sent ✓` disabled during short cooldown -> `Resend` re-enabled; `Retry` + alert on error), empty state for chapters without guide sections, and redirect to `/campaigns/[id]` on non-DM / `404`.
- Unit and integration tests covering storage/cascade, template list/detail projection, copy-route section split & rollback, guide-route role matrix & orphan filtering & no-leak regression, `postSceneMessage` & `SceneFeedItem`, `CampaignRoleContext` / `CampaignLayout` DM tab visibility, and `ChapterGuide` UI behavior.

### Out of Scope (non-goals)

- Adventure bundle JSON schema and importer CLI (#847, Part B — starts after this change merges).
- Importing or authoring any real adventure bundle (Task 13, owner-run and gitignored).
- In-app UI for importing adventures or editing chapter guide sections (`CampaignEditor` and `sanitizeChapters` are untouched).
- Importing maps or images in templates (DMs continue using Push Scene per campaign).
- Markdown or rich-text rendering for guide sections (plain text with preserved line breaks only).
- Linking encounters to chapters in the data model.
- Migrating the 50 existing campaign templates to include sections.
- Persisting "Sent" state across page reloads (in-memory per page session only).
- Blocking authenticated users from reading global templates through global template endpoints.

## What Changes

- **Data model & validation (`lib/types.ts`, `lib/utils/campaignGuide.ts`):** Define `ChapterSection`, `TemplateChapter`, `CampaignGuide`, and shared limit constants + backend validation helper.
- **Persistence (`lib/storage/campaignGuideRepo.ts`, `lib/storage/campaignRepo.ts`, `lib/storage/campaignTemplateRepo.ts`, `lib/db.ts`):** Add `campaignGuides` collection repo with unique `campaignId` index, cascade delete on `deleteCampaign`, and strip `chapters.sections` from `loadGlobalCampaignTemplates()`.
- **API routes (`app/api/campaigns/global/[id]/copy/route.ts`, `app/api/campaigns/[id]/guide/route.ts`):** Split template sections into `campaignGuides` during copy (with rollback support) and expose DM-only `GET /api/campaigns/[id]/guide`.
- **Scene push sharing (`lib/utils/sceneMessages.ts`, `lib/components/SceneComposer.tsx`, `lib/components/SceneFeedItem.tsx`):** Share `postSceneMessage` and preserve caption line breaks with `whitespace-pre-wrap`.
- **DM role context, layout nav & Guide UI (`lib/hooks/useIsDM.ts`, `app/campaigns/[id]/layout.tsx`, `app/campaigns/[id]/guide/page.tsx`, `lib/components/ChapterGuide/`):** Provide lifted DM role context in `CampaignLayout`, render DM-only `Guide` tab, and implement the Chapter Guide page and section blocks.

### Capabilities

- **New Capabilities:**
  - `chapter-guide` (`openspec/changes/campaign-chapter-guide/specs/chapter-guide/spec.md`) — DM-only chapter guide storage, backend validation, template list/detail projection, copy-time section splitting, DM-only guide API, shared scene-push with line breaks, lifted DM role context + nav tab, and Chapter Guide UI.
- **Modified Capabilities:**
  - None (all existing campaign GET/list/POST/PATCH/SSE routes, `CampaignChapter`, `Campaign`, `sanitizeChapters`, and `CampaignEditor` remain unchanged; `campaign-copy`, `campaign-deletion`, `campaign-subnav`, and `scene-push-render` existing requirements remain intact and are extended additively by `chapter-guide`).

## Risks

- **Accidental leakage of template sections onto `CampaignChapter` during copy** / *High impact* / *Mitigation:* Explicitly destructure `sections` off each chapter in `copy/route.ts` before building `CampaignChapter`, and lock in with an integration regression test asserting neither `GET /api/campaigns/[id]` nor `GET /api/campaigns` contains `sections`.
- **Duplicate `/members/me` requests or regressions in `CampaignLayout` tests (`TC-3.10`, `T9`)** / *Medium impact* / *Mitigation:* Lift `useIsDM` into `CampaignRoleProvider` inside `CampaignLayout` so `SessionControl` and child routes read context with zero extra fetches and no extra props on `SessionControl`; mock `useIsDM` cleanly in layout unit tests.
- **Oversized or malformed template sections reaching `campaignGuides`** / *Medium impact* / *Mitigation:* Validate sections against the shared backend limits (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter, valid `kind`) before writing in `saveCampaignGuide`, ensuring invalid data fails fast and rolls back campaign copy cleanly.
- **Orphaned guide entries after chapter edits/deletes** / *Low impact* / *Mitigation:* `GET /api/campaigns/[id]/guide` intersects stored guide chapters with current `campaign.chapters` IDs and omits deleted chapters.
- **Large catalog responses on `GET /api/campaigns/global`** / *Low impact* / *Mitigation:* Project `{ 'chapters.sections': 0 }` in `loadGlobalCampaignTemplates()` so list responses stay lean while `loadGlobalCampaignTemplateById()` retains full chapters for copying.

## Open Questions

No unresolved ambiguity exists. All design decisions were resolved during exploration prior to this proposal (handout pushing + `Sent ✓` cooldown -> `Resend`, Option A chapter navigation across all campaign chapters, backend enforcement of exported limits, list-all vs get-one template projection split, lifted `CampaignRoleContext` for `useIsDM`, empty `sections: []` producing no guide document, and non-DM/404 redirect to `/campaigns/[id]`).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
