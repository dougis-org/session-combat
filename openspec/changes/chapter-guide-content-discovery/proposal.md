## GitHub Issues

- #856

## Why

- Problem statement: Chapter Guides (the DM-only `campaignGuides` feature shipped in #846 / PR #851) have a working storage, API, and UI contract, and follow-up issues (#847 adventure bundle importer, #853 guide write API, #854 editing UI, #855 backport) are queued. We need a sourced, practical assessment of all 49 cataloged adventures in `docs/research/*.md` plus external open-license sources covering both (1) **ingestion feasibility** (parseable formats, structural fit against `CHAPTER_SECTION_LIMITS`, conversion effort from legally obtained local sources into gitignored `#847` bundles) and (2) **primary-source license classification** to drive secondary **allow-copy stage** gating (`open-copy` vs `gated-copy`).
- Why now / impact: Maintainer policy (2026-12-08) decouples **content ingestion** (load all technically parseable content possible into global templates via owner-run gitignored `#847` bundles) from **licensing enforcement** (controlled as a secondary step at the `allow copy` stage on `POST /api/campaigns/global/[id]/copy`). Completing this discovery report unblocks selecting `#847` ingestion pilots, defining the prerequisite allow-copy gate before non-open bundles enter a shared database, and picking `#853`/`#854` manual-entry examples.
- Current vs desired behavior:
  - Current: `docs/research/*.md` contains 49 module structure files (chapter counts, titles, level ranges, encounter plans; only a few cite a publisher or source product) with no license classification, allow-copy gate tier, content-shape assessment against `CHAPTER_SECTION_LIMITS`, format/parsing effort estimate, or ranked pilot recommendation. Additionally, `POST /api/campaigns/global/[id]/copy` currently allows any authenticated user to copy any global template's `sections` without a copy-stage license check.
  - Desired: `docs/research/chapter-guide-content-discovery.md` provides a complete 8-section research report inventorying all 49 modules, citing primary-source license terms/policies by URL and date checked, mapping each module to an allow-copy gate tier (`open-copy` vs `gated-copy`), estimating section shape and local-source parsing effort without touching prose, recommending 3–5 pilot candidates spanning open-license `#847` ingest, gated-copy `#847` ingest, and `#853`/`#854` manual entry, and escalating remaining blockers (including allow-copy gate design and catalog metadata errors) in a structured **Needs maintainer** section.
- Constraints, assumptions, edge cases:
  - Fixed runtime contracts (do not change here): `lib/utils/campaignGuide.ts` (`CHAPTER_SECTION_LIMITS`: `kind` in `read-aloud | dm-notes | handout`, `title <= 200` chars, `text <= 5000` chars, `<= 60` sections per chapter, plain text), owner-only gitignored bundles under `content/adventures/*` (#847), and per-DM manual entry via #853/#854 (no per-DM bundle import). Note: implementing the secondary **allow-copy gate** is a separate follow-up code issue (proposed in Section 8 and flagged as a prerequisite blocker before loading `proprietary`/`unclear` bundles into any shared/multi-user DB).
  - Hard no-content rule (this research PR): never download, fetch, import, seed, mirror, screenshot, quote, or commit any adventure content or copyrighted prose (even if freely licensed). Web lookups remain strictly limited to license terms, usage policies, and publisher statements on the maintainer-approved allowed-domain list (`wizards.com`, `media.wizards.com`, `dndbeyond.com` [SRD/legal/fan-content only], `creativecommons.org`, `paizo.com` [Community Use/ORC only], `opengamingfoundation.org`, `orclicense.com`, `web.archive.org` [moved policy pages only], and official publisher/author policy/licensing/FAQ pages only). Future ingestion of local sources must use legally owned local files only — never paywall/login bypasses or ToS-forbidden scraping, and never committed to git.
  - Evidence & escalation rules: `docs/research/*.md` files are structure data only, not license evidence; never infer licenses from fan wikis; never contact publishers; never bypass paywalls, logins, or fetch/ToS blocks. Any unclear license/metadata/format blocker across the 11 **Needs maintainer** categories must be recorded as `unclear` with a structured 6-field `(a)`–`(f)` entry (including the maintainer's 2026-12-08 copy-stage gating decision where resolved).
  - Stop conditions: stop researching any blocked/unclear source immediately; stop once 5 qualifying pilots are identified; timebox research at ~4h; discard and mark off-limits any URL that returns adventure prose.
  - Edge cases: `POST /api/campaigns/global/[id]/copy` currently lacks an allow-copy gate (must be built before non-open templates are seeded to a multi-user environment); modules whose publisher/edition is omitted or misattributed in `docs/research/*.md`; scan-only legacy PDFs requiring OCR; chapters likely to exceed `5000` chars/section or `60` sections/chapter (`needs splitting`).
  - Assumption: existing 49 `.md` files in `docs/research/` represent the complete module catalog to inventory (`ls docs/research/*.md` excluding the new discovery doc); maintainer PR approval serves as final pilot sign-off.

## Scope

### In Scope

- Inventory all 49 modules in `docs/research/*.md` (slug, title, publisher/edition as stated or `unknown`, chapter count/titles, level range) without web lookups.
- Classify distinct publisher/ruleset families using allowed-domain primary sources only (license/policy name & version, URL, date checked `YYYY-MM-DD`, one-line paraphrase) into `cc-by`, `ogl`, `orc` / `community-use`, `publisher-granted`, `public-domain`, `proprietary`, or `unclear`.
- Estimate content shape (sections/chapter and `needs splitting` flags against `CHAPTER_SECTION_LIMITS`) using only `docs/research/*.md` structure and publicly stated page counts.
- Record public format availability and local-source parsing/conversion effort (`low` / `medium` / `high`), map each module to an allow-copy gate tier (`open-copy` vs `gated-copy`), and apply the 5-factor rubric (`License` [copy-gate tier], `Shape`, `Format/effort`, `Fit`, `Risk`) to produce one recommendation per module (`global-template` [with gate tier], `byo-only`, or `skip`).
- Author `docs/research/chapter-guide-content-discovery.md` containing all 8 required outline sections, including 3–5 pilot candidates (covering open-license `global-template`, gated-copy `global-template`, and `byo-only` manual entry) and an impact-ordered **Needs maintainer** section using the 6-field `(a)`–`(f)` template (including prerequisite allow-copy gate specification `NM-00`).
- Verify the deliverable against the issue's reviewer checklist (49 module rows matching `docs/research/*.md`, every URL host on the allowed list, no verbatim prose quotes, no credentials/connection strings/bundles).

### Out of Scope (non-goals)

- Downloading, fetching, importing, seeding, quoting, or committing any adventure text, screenshots, or bundle files.
- Changing any runtime code, schema, API, UI, or `CHAPTER_SECTION_LIMITS` (`openspec/specs/chapter-guide/spec.md` remains unchanged).
- Designing or implementing per-DM bundle import (dropped from #856; out of scope for #847).
- Creating follow-up GitHub issues (only propose candidate next steps in section 8 of the doc).
- Contacting publishers or providing formal legal advice (the doc records sourced terms and risk levels, not a legal opinion).

## What Changes

- Add `docs/research/chapter-guide-content-discovery.md` containing the 8-section chapter guide content discovery report covering all 49 modules, license-source register, ranked evaluation table, 3–5 pilot recommendations, Needs-maintainer escalations, risks/open questions, and proposed next steps.
- No runtime code, tests, database migrations, or behavioral changes.

### Capabilities

- **New Capabilities**: None.
- **Modified Capabilities**: None (`skip_specs: true` set in `openspec/changes/chapter-guide-content-discovery/.openspec.yaml`; pure documentation/research change with zero runtime behavior delta).

## Risks

- Misreading or over-broadly applying a license (e.g., conflating OGL Open Game Content with Product Identity or fan-content policies with commercial redistribution) / legal exposure if a restricted adventure is copied publicly without an allow-copy gate / Mitigate by citing primary-source URLs + dates checked, defaulting commercial modules to `proprietary` (`gated-copy`), defaulting ambiguous/mixed/blocked sources to `unclear` under `gated-copy` (never `open-copy`, blocked on `NM-00`; poor-fit, broken-metadata, or high-OCR-cost sources stay `byo-only` or `skip`), and escalating via **Needs maintainer**.
- Accidental inclusion of copyrighted prose, long quotes, or non-allowed domain citations in a public repo / copyright infringement or policy violation / Mitigate by strictly enforcing the allowed-domain list, recording one-line paraphrases only, discarding any page returning adventure prose, and running the reviewer checklist before commit.
- Unresolved publisher/edition metadata across 49 heterogeneous `docs/research/*.md` files causing scope creep beyond the ~4h timebox / incomplete or stalled research / Mitigate by grouping by publisher/ruleset family first, deep-diving only plausible freely-licensed candidates, stopping on any of the 11 trigger categories, and listing any timeboxed remainder under Open Questions.
- No freely-licensed module among the existing 49 cataloged adventures qualifies cleanly as a `global-template` candidate / pilot requirement (>=1 global-template candidate) cannot be met solely from the 49 files / Mitigate by also evaluating freely-licensed SRD 5.1/5.2 (CC-BY-4.0), OGL, Creative Commons, or public-domain candidate sources per Method step 2 and flagging any gap explicitly in **Needs maintainer** and Pilot Candidates.

## Open Questions

- No unresolved ambiguity for completing this research deliverable.
  - **PR diff contents vs. OpenSpec workflow** — *Resolved (2026-12-07)*: Maintainer approved including all OpenSpec change artifacts (`openspec/changes/chapter-guide-content-discovery/*`) alongside `docs/research/chapter-guide-content-discovery.md` in the PR diff per standard OpenSpec workflow.
  - **Ingest-all + secondary allow-copy licensing model** — *Resolved (2026-12-08)*: Maintainer directed loading all parseable content possible into global templates (from available local sources via gitignored `#847` bundles) and controlling licensing as a secondary step at the `allow copy` stage (`POST /api/campaigns/global/[id]/copy`). The exact allow-copy enforcement mechanism is tracked as `NM-00` in Section 6 and proposed as a prerequisite follow-up issue in Section 8 before any non-open bundle is seeded to a multi-user database.
  - All other research policy decisions (per-DM manual path, allowed domains, 49-module survey scope, stop conditions, shape estimation rules, 3–5 pilot mix, and the 11 **Needs maintainer** triggers + 6-field template) were resolved by the maintainer in issue #856 comments.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md` (if `skip_specs` is removed), `tasks.md`, and `tests.md` before implementation starts.
