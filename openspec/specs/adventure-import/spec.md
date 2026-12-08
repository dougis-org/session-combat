# adventure-import Specification

## Purpose
Defines the adventure bundle JSON format and the owner-run importer CLI that validates a bundle, resolves library monsters, and idempotently upserts a global campaign template, its monsters and encounters.

## Requirements

### Requirement: Bundle validation

The system SHALL validate a bundle (`schemaVersion: 1`, files at most 5 MB) and report every problem at once as `path: message` lines, exiting 1 with nothing written.

#### Scenario: Multiple errors reported together

- **Given** a bundle with an invalid monster, a duplicate chapter key and an oversized section
- **When** it is validated
- **Then** every problem is listed with its path (e.g. `chapters[2].sections[0].text`), exit code is 1, and nothing is written

#### Scenario: Section length boundary

- **Given** sections with exactly 5000 and 5001 characters of text
- **When** parsed
- **Then** the first passes and the second fails, using limits imported from `CHAPTER_SECTION_LIMITS`

#### Scenario: Unreadable, malformed or oversized file

- **Given** an unreadable file, invalid JSON, or a file over 5 MB
- **When** the CLI runs
- **Then** one message is printed, exit code is 1, and nothing is written

#### Scenario: Slug, key and version rules

- **Given** a wrong `schemaVersion`, a slug/key not matching `^[a-z0-9]+(-[a-z0-9]+)*$` or over 40 chars, or a duplicate chapter/monster key
- **When** parsed
- **Then** each is rejected with its path

### Requirement: Planning and deterministic ids

The system SHALL produce a pure plan with deterministic ids and embedded full encounter stat blocks, and SHALL never guess library references.

#### Scenario: Deterministic ids

- **Given** the example bundle
- **When** planned
- **Then** template id is `adv-example-adventure`, chapters `adv-example-adventure-<key>`, sections `<chapterId>-s1..n`, monsters `cm-example-adventure-<key>`, embedded monsters `adv-<slug>-e-<encounterKey>-m<seq>`

#### Scenario: Library resolution

- **Given** a name present as both SRD and custom monster
- **When** resolved
- **Then** the SRD one wins; zero matches or true ambiguity fails naming the ref and candidate ids; an explicit `id` overrides

#### Scenario: Unknown new-monster reference

- **Given** an encounter referencing a `new` key absent from `monsters[]`
- **When** planned or validated
- **Then** error at `encounters[i].monsters[j]`

#### Scenario: Derived sections pass shared validation

- **Given** any produced plan
- **When** `validateChapterSections` runs on each chapter's derived sections
- **Then** all are accepted

### Requirement: Idempotent apply without collateral writes

The system SHALL upsert only ids it derived, skip unchanged documents, never delete, and abort before any write on a template name collision under a different id.

#### Scenario: Second apply is a no-op

- **Given** a bundle already applied
- **When** applied again
- **Then** every document is reported `unchanged`, zero writes are issued, and `createdAt`/`updatedAt` are unchanged

#### Scenario: Bystanders untouched

- **Given** a database with other templates, monsters and campaigns
- **When** a bundle is applied
- **Then** only bundle-derived ids are written and nothing else is modified or deleted

#### Scenario: Name collision aborts

- **Given** an existing global template with the same name (case-insensitive) under another id
- **When** applied
- **Then** the CLI exits 1 before any write

#### Scenario: Ownership and id collisions abort

- **Given** a planned monster or template id already stored by another bundle slug (ids such as `cm-<slug>-<key>` are ambiguous across slug/key splits) or without this importer's `importedFrom` marker
- **When** applied
- **Then** the CLI exits 1 before any write; creates are insert-only and updates match on `importedFrom`, so a document created or taken over after the diff is never overwritten

#### Scenario: Orphans warned, not deleted

- **Given** a previously imported monster removed from the bundle
- **When** applied
- **Then** the doc remains and the report warns "orphan from earlier import"

#### Scenario: Mid-apply failure

- **Given** a DB error during apply
- **When** the CLI reports
- **Then** exit code is 1, ids already written are listed, and re-running is safe

### Requirement: CLI safety and behavior

The system SHALL default to dry run, require `MONGODB_URI` and `MONGODB_DB` before opening any database connection, and, for runs that reach the database, print only the redacted host and database name. Help, validate-only and missing-environment runs need no connection details and still never emit secrets.

#### Scenario: Dry run writes nothing

- **Given** valid env and no `--apply`
- **When** the CLI runs
- **Then** the report lists creates/updates and no document changes; exit 0

#### Scenario: Missing environment

- **Given** `MONGODB_URI` or `MONGODB_DB` unset or blank
- **When** the CLI runs without `--validate-only`/`--help`
- **Then** a `UsageError` names every missing variable, exit 1, and `getDatabase` is never called

#### Scenario: Validate-only and help need no env

- **Given** no `MONGODB_*` set
- **When** `--validate-only` or `--help` is used
- **Then** it succeeds without connecting; `--help` documents copy semantics

#### Scenario: Usage errors

- **Given** `--apply` with `--validate-only`, an unknown flag, or a missing path
- **When** the CLI runs
- **Then** message plus usage is printed and exit code is 1

#### Scenario: Invalid DNS servers

- **Given** `DNS_SERVERS` contains an invalid entry
- **When** the CLI runs
- **Then** `UsageError`, exit 1

### Requirement: Imported template integration

The system SHALL make imported templates copyable with guides split per #846.

#### Scenario: Read paths

- **Given** an imported template
- **When** `loadGlobalCampaignTemplates` and `loadGlobalCampaignTemplateById` are called
- **Then** the list omits `chapters.sections` and the by-id read returns them

#### Scenario: Copy and guide end to end

- **Given** an imported template with sections
- **When** a user copies it via `POST /api/campaigns/global/[id]/copy`
- **Then** a `campaignGuides` doc exists keyed by new chapter ids, the DM's guide GET returns sections, a player gets 404, and the campaign GET has no `sections`

### Requirement: Repository hygiene

The system SHALL keep real bundles out of git and ship only a synthetic example and README.

#### Scenario: Gitignore rules

- **Given** a file under `content/adventures/other/`
- **When** `git status` is run
- **Then** it is ignored, while `README.md` and `example-adventure/**` are tracked

### Requirement: No secret or text leakage

The system SHALL never print credentials, the full connection URI, or section text in any output.

#### Scenario: Output is secret-free

- **Given** any run, including failures
- **When** stdout/stderr are captured
- **Then** they contain host and db name but never credentials, the full URI, or section text
