## ADDED Requirements

### Requirement: Vecna: Eve of Ruin seeded template includes chapter guides and chapter-accurate encounters

The system SHALL support `TemplateChapter` `sections` in `lib/scripts/seedCampaignTemplates.ts` and populate the global `Vecna: Eve of Ruin` template with original paraphrased chapter descriptions, valid `read-aloud`/`dm-notes`/`handout` sections for all 11 chapters (preserving exact `order` 1–11 and `title`), chapter-accurate custom monsters in `lib/data/customMonsters.ts`, and expanded encounters in `vecnaEncounters()`.

#### Scenario: Seeded Vecna template carries valid chapter guides and preserved chapter keys

- **Given** `seedCampaignTemplates()` runs against a clean `campaignTemplates` collection
- **When** the seeded `Vecna: Eve of Ruin` template is inspected
- **Then** all 11 chapters preserve their canonical `order` (1–11) and `title`, each chapter has a non-empty `description` and non-empty `sections` passing `validateChapterSections`, and all encounters contain valid `Monster` stat blocks with unique instance IDs

#### Scenario: New Vecna custom monsters conform to global monster invariants

- **Given** `CUSTOM_MONSTERS` in `lib/data/customMonsters.ts`
- **When** the `cm-veor-*` monster definitions are validated
- **Then** each has a unique `cm-veor-*` ID, `userId === "GLOBAL"`, `isGlobal === true`, `senses["passive Perception"]` as a string, and canonical `DamageType` values only
