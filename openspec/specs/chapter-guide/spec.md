## Purpose

Provide DM-only structured chapter guide content (`read-aloud`, `dm-notes`, `handout`) stored apart from the campaign document, split on template copy, served exclusively via a DM-only route, and rendered on a dedicated Chapter Guide page with one-click push-to-players scene messaging.

## Requirements

### Requirement: Campaign guide persistence and cascade deletion

The system SHALL store per-campaign chapter sections in a dedicated `campaignGuides` collection with a unique index on `campaignId`, exposing `loadCampaignGuide`, `saveCampaignGuide`, `saveGuideChapter` and `clearGuideChapter`, SHALL stamp `createdAt`/`updatedAt` itself on every write (ignoring caller values), and SHALL delete the campaign's guide document whenever `deleteCampaign` removes the parent campaign.

#### Scenario: Guide round-trip and idempotent upsert by campaignId

- **Given** a `CampaignGuide` document for campaign `C` with valid chapter sections
- **When** `saveCampaignGuide` is called twice for campaign `C` (with updated sections on the second call) and `loadCampaignGuide(C)` is called
- **Then** exactly one document exists in `campaignGuides` for `campaignId: C`
- **And** `loadCampaignGuide(C)` returns the updated guide without a leaked MongoDB `_id` mutation issue

#### Scenario: Loading a guide for a campaign with no guide document

- **Given** no `campaignGuides` document exists for campaign `C`
- **When** `loadCampaignGuide(C)` is called
- **Then** the result is `null`

#### Scenario: Campaign deletion cascades to campaignGuides

- **Given** campaign `C` owned by user `U` has a stored `campaignGuides` document
- **When** `deleteCampaign(C, U)` is called
- **Then** the `campaignGuides` document for `C` is removed along with the campaign document
- **And** `loadCampaignGuide(C)` returns `null`

#### Scenario: Timestamps are repo-owned

- **Given** no guide doc for campaign `C`
- **When** the first write happens, then a later write, then a clear on the existing doc
- **Then** first write has `createdAt === updatedAt`; later writes bump `updatedAt` and never change `createdAt`
- **And** `saveCampaignGuide` called with caller `createdAt`/`updatedAt` stores server values instead

### Requirement: Backend enforcement of chapter section limits

The system SHALL export shared chapter section limit constants (`title <= 200` chars, `text <= 5000` chars, `<= 60` sections per chapter) and enforce section kind (`read-aloud`, `dm-notes`, `handout`) and limit validation on the backend before persisting any `CampaignGuide`.

#### Scenario: Valid sections at boundary limits are accepted

- **Given** a `CampaignGuide` chapter containing 60 sections where a section has a 200-character `title` and a 5000-character `text` and valid `kind`
- **When** `saveCampaignGuide` is called
- **Then** validation succeeds and the guide document is persisted

#### Scenario: Oversized or invalid sections are rejected without writing

- **Given** a `CampaignGuide` containing a section with `title` > 200 chars, `text` > 5000 chars, empty `text`, an unknown `kind`, or a chapter with 61 sections
- **When** `saveCampaignGuide` is called
- **Then** the call rejects with a descriptive validation error
- **And** no document is written to `campaignGuides`

---

### Requirement: Global template list omits sections while detail preserves them

The system SHALL omit `chapters.sections` when listing global campaign templates via `loadGlobalCampaignTemplates()`, while preserving `chapters.sections` when loading a single global template via `loadGlobalCampaignTemplateById()`.

#### Scenario: Listing global templates strips chapter sections

- **Given** a global `CampaignTemplate` whose chapters include `sections`
- **When** `loadGlobalCampaignTemplates()` is called
- **Then** each returned template includes its chapter metadata (`id`, `title`, `order`, `description`, `levelRange`, `location`)
- **And** no chapter in the returned list contains a `sections` field

#### Scenario: Loading a single global template by id retains chapter sections

- **Given** a global `CampaignTemplate` with id `T` whose chapters include `sections`
- **When** `loadGlobalCampaignTemplateById(T)` is called
- **Then** the returned template includes each chapter's `sections` intact

---

### Requirement: Template copy splits chapter sections into campaign guide

The system SHALL strip `sections` from copied `CampaignChapter` objects during `POST /api/campaigns/global/[id]/copy` and write a single `campaignGuides` document keyed by the newly generated chapter IDs when at least one chapter has non-empty sections, rolling back the campaign if the guide write fails.

#### Scenario: Copying a template with sections splits them into campaignGuides

- **Given** a global template with chapters where chapter 1 has `sections` and chapter 2 has no sections
- **When** an authenticated user calls `POST /api/campaigns/global/[id]/copy`
- **Then** the `201` response returns a `Campaign` whose chapters carry no `sections` field
- **And** one `campaignGuides` document is saved for the new `campaignId` containing only chapter 1 keyed by chapter 1's newly generated UUID

#### Scenario: Copying a template with no sections or only empty section arrays writes no guide

- **Given** a global template whose chapters have `sections` omitted or set to `[]`
- **When** an authenticated user calls `POST /api/campaigns/global/[id]/copy`
- **Then** the campaign is created with `201`
- **And** `saveCampaignGuide` is not called and no `campaignGuides` document is written

#### Scenario: Guide write failure during copy rolls back campaign creation

- **Given** a global template with non-empty chapter sections
- **When** `POST /api/campaigns/global/[id]/copy` encounters an error saving the guide document
- **Then** `deleteCampaign` is invoked to roll back the partially created campaign
- **And** the endpoint responds with `500`

---

### Requirement: DM-only guide retrieval endpoint

The system SHALL expose `GET /api/campaigns/[id]/guide` returning `{ chapters: [{ chapterId, sections }] }` exclusively to the campaign's active DM, returning `404 { error: 'Campaign not found' }` to every non-DM caller, omitting orphaned chapter entries, and returning `{ chapters: [] }` when no guide document exists.

#### Scenario: Access control by caller role and membership status

- **Given** campaign `C` has a stored `campaignGuides` document
- **When** `GET /api/campaigns/C/guide` is requested by an unauthenticated caller, a non-member, an invited member, a declined member, a removed member, an active player, or the active DM
- **Then** the unauthenticated caller receives `401`
- **And** the non-member, invited, declined, removed, and active player callers each receive `404` with `{ error: 'Campaign not found' }`
- **And** the active DM receives `200` with `{ chapters }` in stored order

#### Scenario: Campaign with no guide returns empty chapters array

- **Given** campaign `C` has no `campaignGuides` document
- **When** the active DM requests `GET /api/campaigns/C/guide`
- **Then** the response is `200` with `{ chapters: [] }`

#### Scenario: Orphaned guide entries for deleted chapters are omitted

- **Given** campaign `C` has chapters `ch-1` and `ch-2` with guide entries for both, and the DM deletes `ch-2` via `PATCH /api/campaigns/C`
- **When** the DM requests `GET /api/campaigns/C/guide`
- **Then** the `200` response includes `ch-1` and omits `ch-2`

---

### Requirement: No leakage of guide sections through existing campaign routes

The system SHALL ensure that copied campaigns never expose `sections` on `GET /api/campaigns/[id]` or `GET /api/campaigns`, and that `CampaignChapter` and `Campaign` remain unchanged.

#### Scenario: Copied campaign GET and list responses contain no sections

- **Given** a global template with chapter `sections` has been copied via `POST /api/campaigns/global/[id]/copy`
- **When** `GET /api/campaigns/[id]` and `GET /api/campaigns` are requested
- **Then** neither JSON response body contains a `sections` property anywhere

---

### Requirement: Shared scene message posting and paragraph-break rendering

The system SHALL provide a shared `postSceneMessage` helper in `lib/utils/sceneMessages.ts` used by both `SceneComposer` and the Chapter Guide, and SHALL render scene message captions in `SceneFeedItem` with `whitespace-pre-wrap` so paragraph breaks survive.

#### Scenario: Shared postSceneMessage posts group-visible scene messages with or without attachmentId

- **Given** a `campaignId` and caption text
- **When** `postSceneMessage(campaignId, null, text)` is called (and when called with a non-null `attachmentId`)
- **Then** it POSTs `{ kind: 'scene', text, visibility: { scope: 'group' } }` (including `attachmentId` only when provided) to `/api/campaigns/<id>/messages`
- **And** returns `{ message }` on OK or `{ error }` using the server error or default fallback message on failure

#### Scenario: SceneFeedItem preserves paragraph breaks in caption text

- **Given** a `kind: 'scene'` message whose `text` contains newline-separated paragraphs
- **When** `SceneFeedItem` renders the message
- **Then** the caption `<p>` element includes the `whitespace-pre-wrap` class

---

### Requirement: DM-only Guide navigation tab and shared role context

The system SHALL lift DM-role resolution into a `CampaignRoleProvider` inside `app/campaigns/[id]/layout.tsx` so `useIsDM` consumers share one membership lookup per campaign, and SHALL display the `Guide` tab (`/campaigns/[id]/guide`) exclusively to active DMs.

#### Scenario: Guide tab visibility based on DM role

- **Given** `CampaignLayout` renders for campaign `C`
- **When** `useIsDM(C)` resolves to `isDM: true`
- **Then** a `Guide` navigation link pointing to `/campaigns/C/guide` is rendered and marked active when on `/campaigns/C/guide`
- **When** `useIsDM(C)` resolves to `isDM: false`
- **Then** no `Guide` navigation link is rendered

#### Scenario: CampaignRoleProvider deduplicates membership lookups across children

- **Given** multiple components calling `useIsDM(C)` are mounted inside `CampaignRoleProvider` for campaign `C`
- **When** the tree mounts
- **Then** `/api/campaigns/C/members/me` is fetched only once
- **And** `SessionControl` continues receiving only `{ campaignId }` with no extra role props

---

### Requirement: Chapter Guide UI and scene push workflow

The system SHALL render `/campaigns/[id]/guide` for active DMs to browse all campaign chapters, set the active chapter, read formatted chapter sections, and push `read-aloud` and `handout` blocks to players as scene messages, redirecting non-DM / `404` visitors back to `/campaigns/[id]`.

#### Scenario: Chapter navigation, header, and active chapter update

- **Given** a DM opens `/campaigns/C/guide` for a campaign with chapters and a `currentChapterId`
- **When** the page loads
- **Then** it opens on `currentChapterId` (falling back to the first chapter if missing or unknown) and renders `title`, `levelRange`, `location`, and `description`
- **And** the DM can move across all campaign chapters using `<select aria-label="Chapter">`, `Previous chapter`, and `Next chapter` (disabled at boundaries)
- **And** viewing the current chapter displays a `Current chapter` badge, while viewing another chapter shows `Make current chapter` which sends `PATCH /api/campaigns/C` with `{ currentChapterId }`

#### Scenario: Section kind rendering and empty chapter state

- **Given** a DM views a chapter on `/campaigns/C/guide`
- **When** the chapter has `read-aloud`, `handout`, and `dm-notes` sections
- **Then** every block renders with `data-testid="guide-section"`, `data-kind`, and `whitespace-pre-wrap` on its text
- **And** `read-aloud` and `handout` blocks render a `Push to players` button, while `dm-notes` blocks display a `DM only` marker and no push button
- **When** a chapter has no guide sections (including campaigns with `{ chapters: [] }`)
- **Then** the chapter header still renders along with an empty-state note stating no guide content is available for this chapter

#### Scenario: Push to players state transitions and resend cooldown

- **Given** a DM views a `read-aloud` or `handout` section on `/campaigns/C/guide`
- **When** the DM clicks `Push to players`
- **Then** the button enters `Sending…` (disabled) and calls `postSceneMessage(C, null, section.text)`
- **And** on success the button displays `Sent ✓` (disabled) for a short cooldown before switching to an enabled `Resend` button that can push the block again
- **And** on failure an inline `role="alert"` error message appears and the button switches to a working `Retry` button

#### Scenario: Non-DM or 404 guide response redirects to campaign page

- **Given** a non-DM user navigates directly to `/campaigns/C/guide` and `GET /api/campaigns/C/guide` returns `404`
- **When** the guide fetch completes
- **Then** no guide sections are rendered
- **And** the client redirects via `router.replace('/campaigns/C')`

---

### Requirement: Non-functional performance — bounded catalog list payload

The system SHALL avoid shipping chapter section text on global template catalog list requests (see also functional scenario: "CampaignRoleProvider deduplicates membership lookups across children" for single `/members/me` lookup).

#### Scenario: Catalog list projection keeps payload bounded

- **Given** global campaign templates containing multi-kilobyte chapter `sections`
- **When** `GET /api/campaigns/global` queries `campaignTemplates`
- **Then** the MongoDB projection `{ 'chapters.sections': 0 }` excludes section arrays at the database layer before network transfer

---

### Requirement: Non-functional security — no guide metadata in error responses

The system SHALL keep DM-only guide content absent from all error responses (see functional scenarios: "Access control by caller role and membership status", "Copied campaign GET and list responses contain no sections", "Guide tab visibility based on DM role", and "Non-DM or 404 guide response redirects to campaign page").

#### Scenario: Guide route 404 error body leaks no guide metadata

- **Given** a non-DM caller requests `GET /api/campaigns/C/guide` for a campaign with a guide
- **When** the route responds with `404`
- **Then** the JSON body is strictly `{ "error": "Campaign not found" }` with no section text, chapter IDs, or guide existence indicators

---

### Requirement: Non-functional reliability — clean UI timer teardown

The system SHALL clean up UI cooldown timers on unmount (see functional scenarios: "Guide write failure during copy rolls back campaign creation" and "Campaign deletion cascades to campaignGuides" for storage reliability).

#### Scenario: Unmounting GuideSectionBlock during resend cooldown causes no state update errors

- **Given** a DM has just pushed a section and the `Sent ✓` -> `Resend` cooldown timer is pending
- **When** the DM navigates away and `GuideSectionBlock` unmounts before the timer fires
- **Then** the pending timer is cleared cleanly with no unhandled exceptions or post-unmount state updates

### Requirement: DM-only chapter guide write API

The system SHALL expose `PUT` and `DELETE /api/campaigns/[id]/guide/[chapterId]` that only the active DM may use; every other caller (player, invited, declined, removed, outsider, unknown campaign) SHALL receive 404 `{ "error": "Campaign not found" }` before any body is read, and unauthenticated callers 401.

#### Scenario: Role matrix

- **Given** campaign `C` with chapter `ch-1`
- **When** the active DM PUTs valid sections
- **Then** response is 200 `{ chapterId: 'ch-1', sections }`
- **And** a player, invited, declined, removed or non-member caller gets 404 `Campaign not found` and nothing is written (same for DELETE)

#### Scenario: Unauthenticated

- **Given** no session
- **When** PUT or DELETE is called
- **Then** response is 401

### Requirement: PUT replaces a chapter's sections

The system SHALL, on PUT, validate `{ sections }` with `validateChapterSections` after the chapter-exists check, replace the chapter's sections in array order, create the guide doc if absent, treat `sections: []` as DELETE, and respond 200 `{ chapterId, sections }`.

#### Scenario: Round trip, creation and replacement

- **Given** a campaign with no guide doc, then a chapter with 3 stored sections
- **When** the DM PUTs sections, GETs the guide, PUTs 2 different sections, then GETs the guide again
- **Then** the doc is created and GET returns exactly the last 2 sections in sent order

#### Scenario: Unknown chapter

- **Given** `chapterId` not in `campaign.chapters`
- **When** the DM PUTs
- **Then** 404 `{ error: 'Chapter not found' }` and nothing is written

#### Scenario: Validation failures and boundaries

- **Given** a body with 61 sections, title over 200 chars, text over 5000 chars, blank text, unknown kind, duplicate ids, or non-array `sections`
- **When** the DM PUTs
- **Then** 400 `{ error: <first issue> }` and nothing is written
- **And** exactly 60 sections with 200-char title and 5000-char text returns 200

#### Scenario: Body bound and malformed JSON

- **Given** a body over 2 MiB, or malformed/missing JSON
- **When** the DM PUTs
- **Then** 413 `Request body is too large`, or 400 `Invalid JSON` respectively

#### Scenario: Storage failure

- **Given** the repo throws unexpectedly
- **When** the DM PUTs or DELETEs
- **Then** 500 `Failed to save campaign guide` or `Failed to delete campaign guide section`

### Requirement: DELETE clears a chapter idempotently

The system SHALL, on DELETE, remove the chapter entry (whether or not the chapter exists in `campaign.chapters`), never create a `campaignGuides` doc, bump `updatedAt` on an existing doc, and respond 200 `{ chapterId, sections: [] }`.

#### Scenario: Clear and repeat

- **Given** `ch-1` has sections and `ch-2` too
- **When** the DM DELETEs `ch-1` (or PUTs `sections: []`) and repeats it
- **Then** GET omits `ch-1`, `ch-2` is untouched, `updatedAt` is bumped, and the repeat returns 200 `{ chapterId, sections: [] }`

#### Scenario: No guide doc

- **Given** no guide doc exists
- **When** the DM DELETEs
- **Then** 200 `{ chapterId, sections: [] }` and no doc is created

### Requirement: Per-chapter concurrency without clobbering

The system SHALL persist writes per chapter with atomic Mongo updates (no whole-document read-modify-write), so parallel saves of different chapters both persist, including when no guide doc exists, with last-writer-wins for the same chapter and no 409.

#### Scenario: Parallel saves of two chapters

- **Given** chapters `ch-1` and `ch-2` and no guide doc
- **When** the DM saves both in parallel (repeated N times)
- **Then** both chapters persist and exactly one doc exists for the campaign

#### Scenario: Duplicate-key retry

- **Given** the guarded upsert throws E11000
- **When** `saveGuideChapter` retries
- **Then** it succeeds on a later attempt, or throws after 3 failed attempts

### Requirement: Orphaned guide entries are inert

The system SHALL NOT prune guide entries when a chapter is removed via `PATCH /api/campaigns/[id]`; orphans SHALL be omitted by GET, rejected by PUT (404) and removable by DELETE.

#### Scenario: Orphan lifecycle

- **Given** `ch-2` is deleted via PATCH
- **When** the DM GETs, PUTs and DELETEs `ch-2`
- **Then** the entry stays stored after PATCH, GET omits it, PUT returns 404 `Chapter not found`, DELETE returns 200 and removes it

### Requirement: Guide writes leak no guide content

The system SHALL NOT expose guide `sections` in any non-DM response, error body, campaign GET/list/SSE payload, or after PATCH.

#### Scenario: No guide content in non-DM or other routes

- **Given** guide writes have occurred
- **When** `GET /api/campaigns/[id]`, `GET /api/campaigns`, or the campaign SSE stream are read, or a non-DM request errors
- **Then** the system SHALL ensure none contain `sections`; non-DM error bodies are exactly `{ error: 'Campaign not found' }` (See functional scenario: Role matrix)

### Requirement: Same-chapter parallel writes remain valid

The system SHALL resolve parallel saves of the same chapter to exactly one of the submitted payloads.

#### Scenario: Parallel writes remain valid

- **Given** two parallel PUTs of the same chapter
- **When** both complete
- **Then** the stored chapter equals one of the two payloads (last-writer-wins)

### Requirement: Strict all-or-nothing chapter matching for guide backport

The system SHALL provide pure helpers in `lib/utils/guideBackport.ts` (`normalizeTitle`, `matchChapters`, `buildBackportGuide`, `backportGuideId`) that match template and campaign chapters strictly by numeric `order` and NFC-normalized, whitespace-collapsed, case-sensitive `title`, rejecting any duplicate key, length mismatch, or unmatched chapter with no partial backport.

#### Scenario: Exact and whitespace-normalized chapters match

- **Given** template chapters `(1,"A") (2,"B")` and campaign chapters `(1," A ") (2,"B")` with distinct UUIDs
- **When** `matchChapters` runs
- **Then** it returns `{ ok: true, pairs }` mapping each template chapter ID to its corresponding campaign chapter ID

#### Scenario: Mismatched, reordered, renamed, case-changed, or duplicate chapters are rejected

- **Given** template and campaign chapter lists that differ in length, reorder titles, rename a title, change letter case, or contain duplicate `(order, normalizedTitle)` keys
- **When** `matchChapters` runs
- **Then** it returns `{ ok: false, reason }` with `duplicate-key`, `count-differs`, or `no-match` respectively

#### Scenario: Building a backport guide mirrors copy semantics without timestamps

- **Given** matched chapter pairs and template chapters where some have non-empty `sections` and some do not
- **When** `buildBackportGuide` runs
- **Then** it returns `{ id: "guide-backport-<campaignId>", campaignId, chapters }` in template order with only sectioned chapters keyed by campaign chapter ID, identical section IDs/content, and no `createdAt` or `updatedAt` fields

### Requirement: Create-only guide persistence for backport

The system SHALL expose `createCampaignGuideIfAbsent` in `lib/storage/campaignGuideRepo.ts` that validates chapters via `validateGuideChapters`, stamps one server-side `now` for both `createdAt` and `updatedAt` (ignoring caller timestamps), inserts via `insertOne`, and returns `false` on duplicate `campaignId` (E11000) without modifying the existing document.

#### Scenario: Insert when absent and no-op when already present

- **Given** campaign `C` has no `campaignGuides` document
- **When** `createCampaignGuideIfAbsent` is called twice for campaign `C`
- **Then** the first call inserts the document with `createdAt === updatedAt` and returns `true`, and the second call returns `false` leaving the stored document unchanged

#### Scenario: Invalid guide sections are rejected without writing

- **Given** a backport guide containing invalid section data
- **When** `createCampaignGuideIfAbsent` is called
- **Then** it throws `CampaignGuideValidationError` and writes nothing to `campaignGuides`

### Requirement: One-time chapter guide backport CLI

The system SHALL provide a dry-run-by-default CLI (`lib/scripts/backportChapterGuides.ts`, `npm run backport:guides`) reusing `lib/scripts/cliCommon.ts` that requires explicit `MONGODB_URI` and `MONGODB_DB`, creates missing `campaignGuides` only with `--apply`, supports `--campaign <id>`, `--json`, and `--help`, never overwrites existing guides or modifies `campaigns`, and prints IDs-only reports.

#### Scenario: Dry run writes nothing and apply is idempotent

- **Given** a global template with sectioned chapters and a matching campaign copied without a guide
- **When** `npm run backport:guides` runs without `--apply`, then runs twice with `--apply`
- **Then** the dry run reports `backport` and writes nothing; the first `--apply` creates one `campaignGuides` document; the second `--apply` reports `guide-exists`, writes nothing, and exits `0`; and `campaigns` is unchanged

#### Scenario: Env guard, scoping, failure isolation, and report hygiene

- **Given** `MONGODB_URI` or `MONGODB_DB` is missing, or `--campaign <unknown>` is passed, or one campaign write throws
- **When** `runCli` executes
- **Then** missing env exits `1` naming the missing variable(s) before connecting; `--help` exits `0` without env; failure on one campaign still processes remaining campaigns and exits `1`; and output contains only IDs, counts, reason codes, and error messages (no names, titles, text, or credentials)

#### Scenario: Rollback filter removes only unedited backport guides

- **Given** two backported guides where one was later edited (`updatedAt > createdAt`) and one was not (`createdAt === updatedAt`)
- **When** the runbook rollback filter `{ id: /^guide-backport-/, $expr: { $eq: ["$createdAt", "$updatedAt"] } }` deletes matching documents
- **Then** the unedited backport guide is deleted and the edited guide remains intact

### Requirement: Optional map/image URL on chapter guide sections

The system SHALL support an optional `imageUrl` field on `ChapterSection` (max 500 characters, restricted to site-relative `/...` paths without `//` or `..` traversal, or `https://` URLs), validate it in `chapterSectionSchema`, and render the image inside `GuideSectionBlock` with a full-size link and graceful fallback if the image fails to load.

#### Scenario: Valid relative and HTTPS image URLs pass validation and render in GuideSectionBlock

- **Given** a `ChapterSection` with `imageUrl: "/maps/local/veor/ch01.webp"` or `"https://example.com/map.png"`
- **When** `validateChapterSections` runs and `GuideSectionBlock` renders
- **Then** validation succeeds and `GuideSectionBlock` renders an `<img>` linked to `imageUrl`

#### Scenario: Unsafe or oversized image URLs are rejected

- **Given** a `ChapterSection` with `imageUrl` using `javascript:`, `data:`, `http://`, protocol-relative `//`, path traversal `..`, or exceeding 500 characters
- **When** `validateChapterSections` runs
- **Then** it throws `CampaignGuideValidationError`

### Requirement: Non-functional security — CLI report and connection hygiene

The system SHALL redact MongoDB URIs to host-only in `Target:` output and omit campaign names, chapter titles, and section text from all CLI stdout/stderr output (see functional scenario: "Env guard, scoping, failure isolation, and report hygiene").

#### Scenario: No credentials or content leak in CLI output

- **Given** a MongoDB URI with embedded credentials and campaigns with titled chapters and guide text
- **When** `runCli` runs in default or `--json` mode
- **Then** stdout and stderr contain neither credentials nor campaign names, chapter titles, or section text

### Requirement: DM can add a guide section to any chapter

The system SHALL let the DM add a section (kind, optional title, text) to the selected chapter, including a chapter with no sections, by saving the full updated array through `PUT /api/campaigns/:id/guide/:chapterId` with a generated unique section id.

#### Scenario: Add section on an empty chapter

- **Given** a DM viewing a chapter whose guide has no sections
- **When** the DM clicks "Add section", picks kind `dm-notes`, enters text, and saves
- **Then** one PUT is sent with `sections` containing exactly the new section with a non-empty id
- **And** after a 2xx response the section renders in the chapter list

#### Scenario: Add is blocked at the section cap

- **Given** a chapter that already has 60 sections
- **When** the DM views the guide
- **Then** the "Add section" button is disabled with a hint that the limit is reached

### Requirement: DM can edit a guide section

The system SHALL let the DM edit an existing section's kind, title and text inline with Save and Cancel, preserving `id` and, for sections with an `imageUrl`, preserving the image and allowing only title and text changes.

#### Scenario: Edit text and save

- **Given** a text section with id `s1`
- **When** the DM clicks Edit, changes the text, and saves
- **Then** a PUT is sent whose array has `s1` with the new text and all other sections unchanged
- **And** the block shows the new text, and "Push to players" sends the new text

#### Scenario: Cancel discards changes

- **Given** a section in edit mode with modified text
- **When** the DM clicks Cancel
- **Then** no request is sent and the original text is shown

#### Scenario: Map sections keep their image

- **Given** a section with an `imageUrl`
- **When** the DM edits its title and saves
- **Then** the PUT payload retains the same `imageUrl` and the kind cannot be changed

### Requirement: Editor enforces section limits before saving

The system SHALL validate the editor against `CHAPTER_SECTION_LIMITS` (non-blank text, title <= 200, text <= 5000 characters), render live `FieldCounter` counts (`{len} / 200`, `{len} / 5000`) linked via `aria-describedby` without `aria-live`, show live over-limit inline alerts with `aria-invalid="true"` without truncating via `maxLength`, and block Save while focusing the first invalid field.

#### Scenario: Blank text is rejected client-side

- **Given** the editor open with whitespace-only text
- **When** the DM clicks Save
- **Then** an alert states `Text is required.`, the text field gets `aria-invalid="true"` and receives focus, and no PUT is sent

#### Scenario: Over-length title or text is rejected client-side

- **Given** a 201-character title or 5001-character text
- **When** the field value exceeds `CHAPTER_SECTION_LIMITS` and the DM clicks Save
- **Then** the counter turns red (`201 / 200` or `5001 / 5000`), an inline alert (`Title must be at most 200 characters.` or `Text must be at most 5000 characters.`) appears live with `aria-invalid="true"`, the invalid field receives focus, and no PUT is sent

### Requirement: DM can delete a guide section with confirmation

The system SHALL let the DM delete a single section after confirming in a modal `ConfirmDialog` (`Delete section?`, `Delete section` / `Keep section`), saving the array without that section; deleting the last section SHALL leave a valid empty chapter.

#### Scenario: Confirm delete

- **Given** a chapter with sections `a`, `b`
- **When** the DM clicks `Delete` on `a` and confirms `Delete section` in the modal dialog
- **Then** a PUT is sent with only `b`, and `a` disappears from the list

#### Scenario: Declining delete

- **Given** the `Delete section?` modal dialog is open for section `a`
- **When** the DM clicks `Keep section` or presses Escape
- **Then** no request is sent and `a` remains

### Requirement: DM can reorder text sections

The system SHALL provide move up and move down controls on text sections that swap the section with its adjacent text section and persist the new order, with Up disabled on the first and Down on the last; map sections SHALL keep their positions.

#### Scenario: Move a section up

- **Given** text sections `a`, `b`, `c`
- **When** the DM clicks Move up on `c`
- **Then** a PUT is sent ordering `a`, `c`, `b` and the list renders in that order

#### Scenario: Boundary controls are disabled

- **Given** text sections `a`, `b`
- **When** the guide renders
- **Then** Move up on `a` and Move down on `b` are disabled

### Requirement: Failed saves do not desync the UI

The system SHALL update local guide state from the `200` PUT response's `sections` (deleting the chapter key when empty), abort in-flight saves on unmount without post-unmount state updates, keep the editor open with the server error (or generic fallback) on failure, and disable section controls while a save is in flight.

#### Scenario: Server rejects the save

- **Given** the editor open with valid-looking input
- **When** the PUT returns 400 with `{error: "text must be a non-empty string"}`
- **Then** that message is shown, the editor stays open, and the displayed sections are unchanged

#### Scenario: Controls disabled during save

- **Given** a PUT that has not yet resolved
- **When** the DM looks at Add, Edit, Delete and move controls
- **Then** they are disabled until the request settles

#### Scenario: In-flight save is aborted cleanly on unmount

- **Given** a PUT that has not yet resolved
- **When** `ChapterGuide` unmounts before the PUT settles
- **Then** the request is aborted via `AbortController` with no post-unmount state update or console error

### Requirement: Unsaved changes guard for navigation, links, and cancel

The system SHALL track dirty state across open inline section editors, register `beforeunload` and capture-phase same-origin link interception while dirty, and prompt with a modal `ConfirmDialog` (`Discard unsaved changes?`) before discarding dirty edits on chapter navigation, same-origin link clicks, or inline `Cancel`, while allowing clean editors to close or switch chapters without prompting.

#### Scenario: Dirty chapter navigation prompts before switching

- **Given** a DM has unsaved text typed in an open inline `SectionEditor`
- **When** the DM clicks `Previous chapter`, `Next chapter`, or selects another chapter in `<select aria-label="Chapter">`
- **Then** the `Discard unsaved changes?` confirmation modal opens and the chapter does not change
- **And** choosing `Keep editing` preserves the chapter and unsaved text, while choosing `Discard changes` drops the draft and switches chapters

#### Scenario: Clean open editor navigates without prompting

- **Given** a DM opens an inline `SectionEditor` without modifying its fields
- **When** the DM switches chapters or clicks `Cancel`
- **Then** no confirmation dialog opens and the chapter switches or editor closes immediately

#### Scenario: Dirty Cancel prompts before discarding

- **Given** a DM has modified text in an open inline `SectionEditor`
- **When** the DM clicks `Cancel`
- **Then** the `Discard unsaved changes?` confirmation modal opens
- **And** choosing `Keep editing` keeps the editor open with the draft, while choosing `Discard changes` closes the editor without sending a request

#### Scenario: beforeunload and same-origin link interception while dirty

- **Given** a DM has unsaved edits in an open inline `SectionEditor`
- **When** a `beforeunload` event fires or the DM clicks a same-origin `<a href>` (primary button, no modifiers, not `target="_blank"`, not `download`, not a pure `#hash` change)
- **Then** `beforeunload` calls `preventDefault()` and sets `returnValue = ''`, and the link click opens `Discard unsaved changes?` and navigates via `router.push` only on confirm
- **And** after saving, discarding, or unmounting, both listeners are removed

### Requirement: Accessibility status announcements and focus management

The system SHALL provide a visually hidden `role="status"` live region announcing save, reorder, and delete outcomes, render a `{n} / 60 sections` counter beside `Add section`, and manage keyboard focus after invalid save, reorder, and delete operations.

#### Scenario: Status announcements on save, reorder, and delete

- **Given** a DM is viewing `/campaigns/C/guide`
- **When** a section add/edit succeeds, a text section moves, or a section is deleted
- **Then** the `role="status"` region announces `Chapter guide saved`, `Section moved to position {m} of {total}`, or `Section deleted, {total} remaining` respectively

#### Scenario: Focus management after invalid save, move, and delete

- **Given** a DM operates the guide using keyboard controls
- **When** Save is pressed with an invalid field, or a section is moved, or a section is deleted
- **Then** invalid Save focuses the first invalid field; Move keeps focus on the moved section's same move button (or the opposite move button at a boundary); Delete focuses the next section's `Edit` button, else previous, else `Add section`

### Requirement: Real-API end-to-end guide editing workflow

The system SHALL verify DM guide authoring, editing, keyboard reordering, modal deletion, dirty-navigation and `beforeunload` guards, pushed-text updates, client and real-server validation errors, and non-DM redirection in `tests/e2e/campaign-guide-edit.spec.ts` against the real Next.js API and test database without route mocking.

#### Scenario: Real-API persistence, guards, error handling, and role redirect

- **Given** a seeded campaign with two chapters, an active DM, and an active player running against the real test server and database
- **When** the Playwright suite executes `tests/e2e/campaign-guide-edit.spec.ts` without mocking `/api/campaigns/*/guide*`
- **Then** added/edited/reordered/deleted sections persist across reload and match `GET /api/campaigns/C/guide`, dirty chapter switches and `beforeunload` prompt appropriately, pushing an edited section sends the saved text, 5001-char text blocks client-side while a deleted chapter surfaces `404 Chapter not found`, and the player is redirected to `/campaigns/C`
