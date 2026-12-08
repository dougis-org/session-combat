# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Antigravity | Reviewer(s): dougis | Required approvals: 1 (maintainer PR approval = pilot sign-off)

## Preparation

- [x] Enter the change's worktree `.worktrees/chapter-guide-content-discovery` (created from `origin/main`) and confirm branch `chapter-guide-content-discovery` is pushed to remote

## Preflight

- [x] Verify pre-commit / PR review capability (`openspec-review-code` / `pr-reviewer`) is available; note any tooling constraints and proceed per repo workflow

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. This is a docs-only research change (`skip_specs: true`); verification checks are defined first in `openspec/changes/chapter-guide-content-discovery/tests.md` and executed against `docs/research/chapter-guide-content-discovery.md`.

- [x] Mark issue `#856` in-progress (apply skill, "Issue lifecycle")
- [x] 1. Extract local inventory from all 49 `docs/research/*.md` files (slug, title, publisher/edition as stated or `unknown`, chapter count/titles, level range) and group by publisher/ruleset family without web lookups — verify: inventory covers all 49 files in `docs/research/*.md`; tests: `T1`, `T2`
- [x] 2. Look up primary-source license terms, usage policies, and publisher statements on the #856 allowed-domain list only (never fetching adventure prose, never contacting publishers, stopping immediately on any of the 11 **Needs maintainer** triggers) to build the License-Source Register and classify all publisher families plus candidate freely-licensed sources (SRD 5.1/5.2 CC-BY-4.0, OGL 1.0a, Paizo CUP/ORC, CC/public-domain releases) — verify: every non-`proprietary`/non-`unclear` claim has policy name, allowed-domain URL, `YYYY-MM-DD` date, and one-line paraphrase; tests: `T3`, `T4`, `T5`
- [x] 3. Estimate content shape (`est. sections/chapter`, `needs splitting` flags against `CHAPTER_SECTION_LIMITS`) and format/conversion effort (`low`/`medium`/`high`) from `docs/research/*.md` and public product/policy pages only, score all 49 modules with the 5-factor rubric, select 3–5 pilots (>=1 freely-licensed `global-template` candidate, >=1 `byo-only` example), and author all 8 sections of `docs/research/chapter-guide-content-discovery.md` including impact-ordered **Needs maintainer** entries with all 6 fields `(a)`–`(f)` — verify: all 8 sections present, 49 module rows, 3–5 pilots, every `unclear`/blocked item has a complete `(a)`–`(f)` entry; tests: `T1`, `T2`, `T3`, `T4`, `T5`, `T6`
- [x] 4. Run the #856 reviewer checklist against `docs/research/chapter-guide-content-discovery.md` and `git diff` (exact 49-row count, every URL host on the allowed list, zero long verbatim quotes, zero credentials/bundles/adventure prose, diff limited to `docs/research/chapter-guide-content-discovery.md` and `openspec/changes/chapter-guide-content-discovery/*`) — verify: all `tests.md` cases `T1`–`T7` pass; tests: `T1`–`T7`

Reuse existing project metadata (`docs/research/*.md`, `lib/utils/campaignGuide.ts`, `openspec/specs/chapter-guide/spec.md`) without modifying runtime code.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run verification checks (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks (docs-only change, i.e. every changed file is `.md`/`.yaml`: run build check per apply skill, plus `openspec validate chapter-guide-content-discovery --strict` and all `tests.md` verification checks). All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #856`
- [ ] Mark issue `#856` in-review
- [ ] Run the apply skill's PR triage loop (review sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures; never waive, lower, skip, or disable a check.

Blocking: CI failure, security/content-hygiene finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (no spec deltas due to `skip_specs: true`; single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
