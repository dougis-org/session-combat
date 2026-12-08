## Purpose

Provide DM-only structured chapter guide content (`read-aloud`, `dm-notes`, `handout`) stored apart from the campaign document, split on template copy, served exclusively via a DM-only route, and rendered on a dedicated Chapter Guide page with one-click push-to-players scene messaging.

## ADDED Requirements

### Requirement: Campaign guide persistence and cascade deletion

The system SHALL store per-campaign chapter sections in a dedicated `campaignGuides` collection with a unique index on `campaignId`, exposing `loadCampaignGuide` and `saveCampaignGuide`, and SHALL delete the campaign's guide document whenever `deleteCampaign` removes the parent campaign.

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

---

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
