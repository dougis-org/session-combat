Only record what the proposal does not already say; write "see proposal" for goals, non-goals, risks or questions it covers.

## Context

- Consumes existing Phase 1 & Phase 2 help contracts without modifying them:
  - `lib/help/schema.ts` (`HelpArticleMetaSchema`, `HELP_ROLES`, `HELP_KINDS`)
  - `lib/help/registry.ts` (`getAllArticles`, `getSearchIndex`)
  - `lib/help/routeContext.ts` (`resolveContextualHelp`)
  - `lib/help/navigation.ts` (`getWorkflowNeighbors`, `filterByRole`, `isPublic`)
  - `lib/components/help/HelpLanding.tsx` (auto-renders `DM Quickstart` hero card when `dm/quickstart` exists)
  - `scripts/generate-help-topics.js` -> regenerates `lib/help/topics.ts` (`HELP_TOPIC_IDS`, `HELP_TIPS`)
  - `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts`
- Phase 5 UX fixes (`#909`–`#911`) are live on `main`; guides reflect those fixed behaviors directly rather than documenting workarounds.

## Goals / Non-Goals

- Technical goals:
  - Achieve 100% contextual route coverage for all non-combat DM routes (`/`, `/campaigns`, `/parties`, `/campaigns/*`, `/monsters`, `/monsters/import`, `/spells/import`, `/encounters`, `/campaigns/*/encounters`, `/campaigns/*/prompts`, `/campaigns/*/library`, `/campaigns/*/guide`, `/campaigns/*/sessions`).
  - Pre-register frontmatter `anchors` needed by Phase 3c (`#905`), specifically `dm/running-live-sessions#force-end`, so inline `HelpTip` wiring requires zero content edits.
  - Keep `contentIntegrity.test.ts` and `topics.test.ts` green independently of unauthored peer issues (`#904`, `#906`, `#907`).
- Non-goals: see proposal.

## Decisions

### Decision 1: Article Taxonomy, Ordering, and Workflow Chain

- Chosen: Place all six guides under `content/help/dm/` with `kind: workflow` and sequential `order` values `1`–`6`:
  1. `dm/quickstart` (`order: 1`, `roles: [dm]`)
  2. `dm/campaigns-and-parties` (`order: 2`, `roles: [dm]`)
  3. `dm/inviting-players` (`order: 3`, `roles: [dm]`)
  4. `dm/monsters-and-encounters` (`order: 4`, `roles: [dm, admin]`)
  5. `dm/prompts-library-and-guide` (`order: 5`, `roles: [dm]`)
  6. `dm/running-live-sessions` (`order: 6`, `roles: [dm]`)
  Alternative: mix `workflow` and `reference` kinds; rejected because `getWorkflowNeighbors` in `lib/help/navigation.ts` chains `workflow` siblings in the same category by `order`, giving DMs a continuous prev/next stepper from quickstart through live sessions, while reserving `order: 7`–`9` for `#904`. Including `admin` on `dm/monsters-and-encounters` lets admins resolve `/monsters/import` and `/spells/import` even when `isDM` is false, while `isPublic` keeps the article visible because `dm` is present.
- Proposal element addressed: Six DM workflow guides under `content/help/dm/`.
- Requirements and testability: Functional spec `help-dm-workflow-docs` requirements "Deliver the six DM workflow guides" and "Maintain sequential DM workflow navigation"; NFR: deterministic workflow order. Scenarios: "All six DM workflow articles load with valid metadata", "DM workflow stepper links articles in order 1 through 6".

### Decision 2: Non-Overlapping Route Ownership and Contextual Resolution

- Chosen: Assign each non-combat DM route pattern to its primary guide (verified against `app/**/page.tsx`):
  - `dm/quickstart`: `["/", "/campaigns"]`
  - `dm/campaigns-and-parties`: `["/campaigns", "/parties"]` (secondary on `/campaigns` behind `dm/quickstart`, primary on `/parties`)
  - `dm/inviting-players`: `["/campaigns/*"]`
  - `dm/monsters-and-encounters`: `["/monsters", "/monsters/import", "/spells/import", "/encounters", "/campaigns/*/encounters"]`
  - `dm/prompts-library-and-guide`: `["/campaigns/*/prompts", "/campaigns/*/library", "/campaigns/*/guide"]`
  - `dm/running-live-sessions`: `["/campaigns/*/sessions"]`
  Alternative: omit `/campaigns` from `dm/campaigns-and-parties`; rejected because showing `dm/quickstart` as primary and `dm/campaigns-and-parties` as secondary on `/campaigns` gives both first-time and returning DMs immediate guidance.
- Proposal element addressed: Accurate `routes` frontmatter and contextual `HelpDrawer` matching.
- Requirements and testability: Functional spec requirement "Resolve contextual DM help on non-combat routes"; NFR: all declared route patterns pass `checkRoutes`. Scenarios: "DM routes resolve to the expected primary workflow guide", "Admin import routes resolve for admins".

### Decision 3: Independent Cross-Linking and Frontmatter Anchors

- Chosen: Restrict `related` frontmatter arrays and Markdown `/help/...` links strictly to slugs present on disk after this change (the six `dm/*` guides and `shared/help-system-overview`). Declare concise frontmatter `anchors` (`tip <= 260` chars, zero emoji, zero `!`), including `dm/running-live-sessions#force-end` matching the Phase 3c (`#905`) contract in the help platform plan.
  Alternative: pre-link to `#904`/`#906` slugs; rejected because `tests/unit/help/contentIntegrity.test.ts` (`checkRelated`, `checkInternalLinks`) fails on missing targets.
- Proposal element addressed: Independent integrity compliance and inline tip anchor readiness.
- Requirements and testability: Functional spec requirements "Expose inline anchor tips for Phase 3c" and "Pass content integrity and brand-voice rules independently"; NFR: zero broken links or voice violations. Scenarios: "Force-end anchor tip is exported in topics", "Integrity suite passes with zero violations".

### Decision 4: Generated Topic Registry and Phase 5 Accurate Copy

- Chosen: Run `node scripts/generate-help-topics.js` after authoring/editing articles to update `lib/help/topics.ts` (`HELP_TOPIC_IDS` and `HELP_TIPS`). Author all prose in `docs/design-system/README.md` DM-clipboard voice (imperative, present-tense, second-person, 5e-fluent, zero emoji, zero `!` outside callouts) and document Phase 5 fixed behaviors (`Spells` nav link, `Guide` card shortcut, single `SessionControl`, fixed Whisper recipient selection, DM-only `Prompts` tab and DM `notes`).
  Alternative: hand-edit `lib/help/topics.ts`; rejected because the file is generated and verified by `tests/unit/help/topics.test.ts`.
- Proposal element addressed: Regenerated `lib/help/topics.ts` and Phase 5 accurate DM-clipboard voice.
- Requirements and testability: Functional spec requirements "Synchronize generated help topic registry" and "Document Phase 5 fixed DM behaviors accurately"; NFR: `topics.test.ts` reports zero slug or tip drift and Fuse.js search returns relevant DM articles. Scenarios: "Generated topics match articles on disk", "DM guides reflect fixed Phase 5 behaviors", "DM guides are discoverable via help search".

## Risks / Trade-offs

- See proposal. Adding six Markdown files increases build-time help compilation by a few milliseconds; negligible.

## Rollback / Mitigation

- Trigger: regression in help build, route resolution, or integrity checks.
- Steps: revert the commit removing `content/help/dm/*.md` and `tests/unit/help/dmWorkflowDocs.test.ts`, and re-run `node scripts/generate-help-topics.js` to restore `lib/help/topics.ts`. No database or user data migration is involved.
- Verification: `npm run test:unit && npm run build`.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code or content, never waive or lower thresholds; re-run locally then push.
- If security checks fail: stop and fix; no waivers without explicit human sign-off.
- If required reviews are blocked/stale: re-request review; escalate to the user after one working day.
- Escalation path and timeout: after two fix iterations, escalate to the user.

## Open Questions

- None (see proposal).

## Traceability

Single home for requirement -> scenario -> task -> test mapping. Test IDs are defined in `openspec/changes/help-dm-workflow-docs/tests.md`.

### help-dm-workflow-docs

- Deliver the six DM workflow guides -> scenario: All six DM workflow articles load with valid metadata -> tasks 1, 2, 3, 4, 5, 6 -> T1
- Maintain sequential DM workflow navigation -> scenario: DM workflow stepper links articles in order 1 through 6 -> tasks 1, 2, 3, 4, 5, 6 -> T2
- Resolve contextual DM help on non-combat routes -> scenarios: DM routes resolve to the expected primary workflow guide, Admin import routes resolve for admins -> tasks 1, 2, 3, 4, 5, 6 -> T3, T4
- Expose inline anchor tips for Phase 3c -> scenario: Force-end anchor tip is exported in topics -> tasks 6, 7 -> T5
- Document Phase 5 fixed DM behaviors accurately -> scenario: DM guides reflect fixed Phase 5 behaviors -> tasks 2, 5, 6 -> T6
- Synchronize generated help topic registry -> scenario: Generated topics match articles on disk -> task 7 -> T7
- Pass content integrity and brand-voice rules independently -> scenario: Integrity suite passes with zero violations -> tasks 1, 2, 3, 4, 5, 6, 7 -> T8
- Search index discoverability -> scenario: DM guides are discoverable via help search -> task 7 -> T9
