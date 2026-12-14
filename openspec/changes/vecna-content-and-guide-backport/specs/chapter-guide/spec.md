## ADDED Requirements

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
