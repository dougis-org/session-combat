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

### Decision 3: Structural shape estimation and 5-factor rubric without reading prose

- Chosen: Estimate sections per chapter and flag `needs splitting` against `CHAPTER_SECTION_LIMITS` (`5000` chars/section, `60` sections/chapter) exclusively from `docs/research/*.md` chapter counts/encounter outlines and publicly stated product page counts. Score each module on the 5-factor rubric (`License` [gating], `Shape`, `Format/effort`, `Fit`, `Risk`) to assign exactly one recommendation: `global-template`, `byo-only`, or `skip`.
- Alternatives considered: Inspecting free adventure PDFs or previews to count exact boxed-text blocks. Rejected by the hard no-content rule ("never fetch the adventure itself even if freely licensed").
- Rationale and trade-offs: Preserves strict copyright hygiene; estimates are explicitly labeled as structural estimates rather than measured text counts.
- Proposal element addressed: Scope — Estimate content shape, record format/conversion effort, and rank/recommend all 49 modules.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: every module row carries license category, estimated sections/chapter + `needs splitting` flag, format, effort (`low`/`medium`/`high`), and exactly one valid recommendation (`global-template`, `byo-only`, or `skip`), with `proprietary` and `unclear` never recommended as `global-template`. Verified by `tests.md` cases `T2` and `T4` (`skip_specs: true`; maps to #856 ACs *Deliverable exists* and *Unclear handled*).

### Decision 4: Pilot selection covering both #847 global templates and #853/#854 BYO manual entry

- Chosen: Select 3–5 pilots satisfying #856's pilot criteria: at least one freely-licensed (`cc-by` / `ogl` / `public-domain` / `publisher-granted`) `global-template` candidate to exercise #847 owner-run bundles (evaluating both the 49 cataloged modules and freely-licensed SRD/CC/OGL/public-domain adventure sources if none of the 49 commercial modules qualify cleanly) and at least one `byo-only` example (e.g., a well-structured 4-chapter catalog module) to exercise #853/#854 per-DM manual entry. Document license evidence (URL + date), shape/split plan against `CHAPTER_SECTION_LIMITS`, and conversion path for each pilot.
- Alternatives considered: Restricting pilots strictly to the 49 existing files even if all 49 are proprietary/unclear. Rejected because #856 explicitly requires at least one freely-licensed `global-template` pilot and Method step 2 explicitly lists free-license candidate sources (SRD 5.1/5.2 CC-BY-4.0, OGL 1.0a, Paizo CUP/ORC, CC releases, public domain).
- Rationale and trade-offs: Satisfies both pilot criteria without misclassifying proprietary catalog modules; clearly distinguishes catalog modules from newly identified freely-licensed candidates.
- Proposal element addressed: Scope — Author Section 5 Pilot candidates (3–5 pilots).
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: Section 5 lists 3–5 pilots including >=1 `global-template` candidate with primary-source license citation and >=1 `byo-only` example, each with shape/split notes and conversion path. Verified by `tests.md` case `T6` (`skip_specs: true`; maps to #856 AC *Pilots*).

### Decision 5: Impact-ordered Needs-maintainer escalation registry for all 11 trigger categories

- Chosen: Record every blocked or unclear item triggering any of the 11 categories in Section 6 (**Needs maintainer**), ordered by impact (pilot candidates first), using a uniform 6-field table/entry format `(a) Item + trigger #(s)`, `(b) What is unclear`, `(c) Evidence (allowed-domain URL + YYYY-MM-DD or "none found")`, `(d) Options`, `(e) Recommended default` (never `global-template` for `unclear`/`proprietary`), `(f) Maintainer action` (concrete step), plus a placeholder `Decision:` line for sign-off. Stop researching any triggered source immediately.
- Alternatives considered: Resolving ambiguous licenses heuristically or omitting non-pilot ambiguities. Rejected by #856's stop conditions and escalation rules.
- Rationale and trade-offs: Eliminates unauthorized legal judgment calls while giving the maintainer an actionable checklist to unblock high-value candidates in PR review.
- Proposal element addressed: Scope — Impact-ordered **Needs maintainer** section with all 6 fields `(a)`–`(f)`.
- Requirements and testability (functional / non-functional), with spec scenario reference: Functional: every `unclear` module and every triggered blocker has a matching Section 6 entry containing all 6 fields `(a)`–`(f)`, a non-`global-template` default in `(e)`, and a concrete maintainer action in `(f)`. Verified by `tests.md` case `T4` (`skip_specs: true`; maps to #856 ACs *Unclear handled* and *Maintainer actions explicit*, plus Gherkin scenario).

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

- None. See `openspec/changes/chapter-guide-content-discovery/proposal.md` (all scope and PR-diff questions resolved by maintainer on 2026-12-07).
