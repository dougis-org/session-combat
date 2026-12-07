## MODIFIED Requirements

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

## ADDED Requirements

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
- **When** the DM PUTs sections, GETs the guide, then PUTs 2 different sections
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

## Traceability

- Proposal element -> Requirement: DM endpoints -> DM-only write API / PUT / DELETE; no clobber -> Per-chapter concurrency; timestamps -> persistence (MODIFIED); orphans -> Orphaned entries inert.
- Design decision -> Requirement: D1 -> DM-only write API, PUT, DELETE; D2 -> Concurrency; D3 -> persistence; D4 -> Orphans.
- Requirement -> Task(s): see `tasks.md` tasks 1-6.
