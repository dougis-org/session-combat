## Context

- Fixed runtime contracts (read-only reference, not modified):
  - `lib/utils/campaignGuide.ts` (`CHAPTER_SECTION_LIMITS`: `titleMaxLength = 200`, `textMaxLength = 5000`, `maxPerChapter = 60`; `kind` in `read-aloud | dm-notes | handout`; plain text).
  - `openspec/specs/chapter-guide/spec.md` (DM-only guide persistence, template split on copy, `GET /api/campaigns/[id]/guide`, UI scene push).
  - Existing research inputs: 49 module markdown files in `docs/research/*.md` (used strictly for structure metadata: slug, title, stated publisher/edition, chapter count/titles, level range).
- Output artifact: `docs/research/chapter-guide-content-discovery.md` (single documentation deliverable, committed alongside `openspec/changes/chapter-guide-content-discovery/*` per maintainer approval).
- Schema note: `skip_specs: true` in `openspec/changes/chapter-guide-content-discovery/.openspec.yaml` — pure documentation/research change with no runtime capability delta.

## Goals / Non-Goals

- See `openspec/changes/chapter-guide-content-discovery/proposal.md` for scope and non-goals.
- Technical goal beyond proposal: make the discovery report machine-verifiable against every acceptance criterion in #856 (exact 49-row inventory count, strict URL host allowlist verification, zero long verbatim quotes, all 8 sections and 6-field Needs-maintainer entries present) so automated checks and reviewers can audit compliance deterministically.

## Decisions

### Decision 1: Local-first 49-module inventory extraction before any web lookup

- Chosen: Parse all 49 files in `docs/research/*.md` locally first to extract slug, title, stated publisher/edition (or `unknown`), chapter count, chapter titles, and level range, and group modules by publisher/ruleset family before making any network calls.
- Alternatives considered: Ad-hoc module-by-module web research. Rejected because it risks redundant lookups, drifting off the ~4h timebox, or accidentally querying non-allowed domains for individual adventure text.
- Rationale and trade-offs: Guarantees 100% coverage of the 49-module catalog with minimal network calls (one primary-source license lookup per distinct publisher/ruleset family).
- Proposal element addressed: Scope — Inventory all 49 modules in `docs/research/*.md` without web lookups.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: ranked table row count equals `49` (every `docs/research/*.md` excluding `chapter-guide-content-discovery.md`). Non-functional: reproducible local extraction without fetching adventure text. Verified by `tests.md` cases `T1` and `T2` (`skip_specs: true`; maps to #856 AC *Deliverable exists*).

### Decision 2: Publisher-family primary-source license register with strict allowlist enforcement

- Chosen: Maintain a dedicated Section 3 License-Source Register keyed by publisher/ruleset family (e.g., Wizards of the Coast D&D 5e/SRD 5.1 & 5.2, Paizo Pathfinder/Community Use/ORC, Kobold Press, Ghostfire Gaming, Swordfish Islands, TSR/classic WotC editions, plus freely-licensed SRD/CC/public-domain candidate sources). Look up terms/policies/FAQ pages exclusively on the approved allowed-domain list and record `(publisher, license/policy name + version, URL, YYYY-MM-DD date checked, one-line paraphrase)`. Every module row references the register by policy name, URL, and date checked when classified outside `proprietary`/`unclear`.
- Alternatives considered: Citing fan wikis or secondary summaries. Rejected by #856 web-lookup rules.
- Rationale and trade-offs: Keeps legal provenance auditable, prevents copying license boilerplate or prose, and cleanly separates commercial `proprietary` defaults from freely-licensed `cc-by` / `ogl` / `orc` / `public-domain` / `publisher-granted` candidates.
- Proposal element addressed: Scope — Classify distinct publisher/ruleset families using allowed-domain primary sources only.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: every non-`proprietary`/non-`unclear` classification cites policy name, allowed-domain URL, and `YYYY-MM-DD` date; every URL host in the entire document is on the approved allowlist. Non-functional: no copyrighted prose or long verbatim quotes. Verified by `tests.md` cases `T3` and `T5` (`skip_specs: true`; maps to #856 ACs *Every claim sourced* and *No content*).

### Decision 3: Two-stage ingest-vs-copy-gate rubric and structural shape estimation without reading prose

- Chosen: Decouple **Stage 1 (Ingestion)** from **Stage 2 (Allow-Copy Licensing)** per maintainer policy (2026-12-08). Estimate sections per chapter and flag `needs splitting` against `CHAPTER_SECTION_LIMITS` (`5000` chars/section, `60` sections/chapter) exclusively from `docs/research/*.md` structure and publicly stated page counts. Rank all 49 modules by ingestion feasibility (available parseable format, text-layer/OCR effort, chapter-model fit, splitting complexity) while assigning both an accurate primary-source `License Category` (`proprietary` / `unclear`) and an explicit `Allow-Copy Gate Tier` (`open-copy` vs `gated-copy`). Commercial/unclear modules may be recommended as `global-template` under `gated-copy` for single-user beta ingestion, with Stage 2 copy gating deferred to a follow-up issue before multi-user launch (`NM-00`); poor-fit, broken-metadata, or high-OCR-cost modules remain `byo-only` or `skip`.
- Alternatives considered: Blocking all `proprietary`/`unclear` modules from template ingestion entirely. Superseded by maintainer directive on 2026-12-08 to maximize template coverage while gating copy access as a secondary step.
- Rationale and trade-offs: Preserves strict copyright provenance and zero-prose research hygiene while giving the owner a clear, feasibility-ranked ingestion roadmap and explicitly flagging the allow-copy gate prerequisite (`NM-00`) so `POST /api/campaigns/global/[id]/copy` never leaks restricted sections to un-entitled users.
- Proposal element addressed: Scope — Estimate content shape, record local-source parsing effort, map allow-copy gate tiers, and rank/recommend all 49 modules.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: every module row carries license category, allow-copy gate tier (`open-copy` vs `gated-copy`), estimated sections/chapter + `needs splitting` flag, format, effort (`low`/`medium`/`high`), and exactly one valid recommendation (`global-template`, `byo-only`, or `skip`), with `proprietary` and `unclear` never marked `open-copy`. Verified by `tests.md` cases `T2` and `T4` (`skip_specs: true`; maps to #856 ACs *Deliverable exists* and *Unclear handled*).

### Decision 4: Pilot selection spanning open-copy ingest, gated-copy ingest, and BYO manual entry

- Chosen: Select 5 pilots satisfying both #856's pilot criteria and the 2026-12-08 ingest-all strategy: (1) an unambiguous `cc-by` (CC BY 4.0) `global-template` / `open-copy` pilot to ship immediately in `#847` Task 13 with zero gate dependency; (2) a specific pre-written `cc-by` (CC BY-SA 4.0) third-party text-layer PDF/ODT pilot (*BF1: Morgansfort*, pending `NM-01` ShareAlike attribution); (3–4) two high-fit commercial 5e `global-template` / `gated-copy` ingestion pilots (`lost-mine-of-phandelver` and `drakkenheim`) gated on `NM-00` (allow-copy gate) to exercise parsing owner-owned commercial/third-party PDFs into gitignored `#847` bundles; and (5) a `byo-only` example (`dragon-of-icespire-peak`) to exercise `#853`/`#854` per-DM manual authoring of original `handout` + `read-aloud` blocks (also eligible for gated-copy ingestion later).
- Alternatives considered: Keeping all commercial modules strictly `byo-only`. Superseded by maintainer directive on 2026-12-08 while retaining >=1 explicit `byo-only` pilot for `#853`/`#854` manual-entry validation.
- Rationale and trade-offs: Unblocks immediate `#847` Task 13 work on a copyright-clean `open-copy` baseline while defining concrete commercial/third-party parsing pilots behind the `NM-00` allow-copy gate.
- Proposal element addressed: Scope — Author Section 5 Pilot candidates (3–5 pilots).
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: Section 5 lists 3–5 pilots including >=1 freely-licensed `open-copy` `global-template` candidate, gated-copy `#847` parsing candidates, and >=1 `byo-only` example, each with primary-source license citation, shape/split notes, and conversion path. Verified by `tests.md` case `T6` (`skip_specs: true`; maps to #856 AC *Pilots*).

### Decision 5: Impact-ordered Needs-maintainer escalation registry including Allow-Copy Gate blocker (`NM-00`)

- Chosen: Record every blocked or unclear item in Section 6 (**Needs maintainer**), ordered by impact, starting with `NM-00` (Allow-Copy License Gate follow-up before multi-user launch — resolved 2026-12-08 as not blocking single-user beta ingestion), followed by `NM-01` (CC BY-SA 4.0 attribution), policy entries recording the maintainer's 2026-12-08 ingest-all/copy-gate decision (`NM-02`–`NM-05`), catalog metadata errors (`NM-06`–`NM-08`), and legacy OCR/reprint/non-module scope items (`NM-09`–`NM-12`). Every entry uses the uniform 6-field format `(a)`–`(f)` plus `Decision:`.
- Alternatives considered: Omitting the allow-copy gate prerequisite from Needs Maintainer. Rejected because `POST /api/campaigns/global/[id]/copy` currently allows any authenticated user to copy `chapters.sections` without checking template licensing.
- Rationale and trade-offs: Ensures the secondary allow-copy control requested by the maintainer is explicitly designed and built before restricted bundles are loaded into production.
- Proposal element addressed: Scope — Impact-ordered **Needs maintainer** section with all 6 fields `(a)`–`(f)`.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: every `unclear` module and every triggered blocker has a matching Section 6 entry containing all 6 fields `(a)`–`(f)`, a safe non-`open-copy` default in `(e)`, and a concrete maintainer action in `(f)`. Verified by `tests.md` case `T4` (`skip_specs: true`; maps to #856 ACs *Unclear handled* and *Maintainer actions explicit*, plus Gherkin scenario).

## Risks / Trade-offs

- See `openspec/changes/chapter-guide-content-discovery/proposal.md` for primary risks and mitigations.
- Technical trade-off: Some official publisher licensing pages may return HTTP 403/429 or block automated fetching (Trigger #4). Mitigation: immediately stop fetching that host, log the blocked lookup in **Needs maintainer** under Trigger #4 without attempting bypasses, and rely on `web.archive.org` only for moved policy pages per allowlist rules.

## Rollback / Mitigation

- Trigger: Reviewer identifies an unallowlisted URL, misclassified license, or accidental quoted text before or after merge.
- Steps: Revert the single docs commit/PR via `git revert <sha>` or amend the PR branch before merge; no runtime code, database state, or migrations are touched.
- Verification after rollback: Confirm `docs/research/chapter-guide-content-discovery.md` is removed or corrected and `npm run build` remains green.

## Operational Blocking Policy

- If CI checks (including build, lint, quality gates, and coverage) fail: inspect failing check logs (`gh run view <run-id> --log-failed`), fix the root cause in the worktree (never waive, skip, or lower thresholds), re-run local validation, and push. Note: since all changed files are `.md`/`.yaml`, CI build-only / doc-only gates apply; verify `npm run build` locally before pushing.
- If security or content-hygiene checks fail (e.g., unallowlisted URL, leaked secret/credential, verbatim copyrighted prose, or accidentally committed bundle under `content/adventures/*`): treat as a hard blocker — strip offending content immediately, re-run checklist verification, and confirm git diff contains only `docs/research/chapter-guide-content-discovery.md` and `openspec/changes/chapter-guide-content-discovery/*`.
- If required reviews are blocked/stale: address all review threads in one commit, run incremental pre-commit review, push, reply and resolve threads via GraphQL; enable auto-merge only after zero review findings, zero unresolved threads, and all required checks passing.
- Escalation path and timeout: maximum two fix-and-push iterations in the PR triage loop; if checks, threads, or security findings remain unresolved on the third assessment, halt and escalate to the maintainer with the exact remaining items.

## Open Questions

- None. See `openspec/changes/chapter-guide-content-discovery/proposal.md` (scope, PR-diff, and two-stage allow-copy gating policy resolved by maintainer on 2026-12-07 and 2026-12-08; prerequisite allow-copy gate design tracked in `NM-00`).
