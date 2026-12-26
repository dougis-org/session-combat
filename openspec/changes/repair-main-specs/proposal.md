## Issue

- TOOLS-16 (Jira, dougis.atlassian.net)

## Why

- Problem statement: 202 of 243 main specs fail `openspec validate --specs --strict`. 165 of them are change deltas copied into `openspec/specs/` unmerged, with `## ADDED Requirements` or `## MODIFIED Requirements` where a main spec needs `## Purpose` and `## Requirements`.
- Why now / impact: OpenSpec does not read requirements outside `## Requirements`, so agents that list or show these specs miss them, and archiving a later MODIFIED or REMOVED delta against them cannot match its target. The PR gate (TOOLS-14) validates changes, not main specs, so it does not catch this.
- Current vs desired behavior: today the failures go unnoticed. No workflow validates main specs today, and `build-test.yml` skips jobs when only Markdown changes, so the check cannot sit behind that filter. Afterwards all 243 specs pass, and a PR that breaks one fails CI.
- Constraints, assumptions, edge cases:
  - Failure groups overlap: 165 specs lack a Purpose, 2 lack a Requirements section, 8 have a placeholder Purpose, 15 have very long requirement text; 4 have requirements outside `## Requirements`, 2 contain delta headers beside valid sections, up to 9 have requirements without SHALL or MUST, up to 8 have requirements without a scenario, and 1 has an incomplete scenario.
  - Non-functional requirements sit in their own sections and often share names such as "Performance"; names must be unique once they move under `## Requirements`.
  - `session-event` still lists two requirements that `2026-09-14-fix-chat-session-awareness` removed, and `session-event` and `session-controls` hold duplicated requirement names.
  - The goal is a spec of current behavior. A requirement that its own change or a later one replaced or removed is never added back.
  - Archived changes are the historical record and stay unchanged.

## Scope

### In Scope

- Rewrite every failing main spec to the `## Purpose` and `## Requirements` structure, keeping its current requirements and scenarios.
- Move the 32 spec files saved outside `openspec/specs/<capability>/spec.md` (150 requirements) to that location, or merge them into the spec that already covers them, by the same current-behavior rule. The validator skips most of them today.
- Drop `ADDED`, `MODIFIED` and similar prefixes from requirement names.
- Move non-functional requirements under `## Requirements` with unique names.
- Write a Purpose for each spec that lacks one, based only on that spec's requirements.
- Fix missing SHALL or MUST wording, missing or incomplete scenarios, and very long requirements without changing what they require.
- Delete `REMOVED` sections, and any requirement an archived change removed. Where two versions of a requirement exist, keep the one from the latest archived change.
- Check every requirement in the failing specs against later archived changes and the current code.
- Restore requirements that an earlier archive overwrote, only when no change replaced or removed them and the current code still meets them. `ledger.csv` lists the candidates; many may be renames.
- Review the archived capabilities that have no main spec, by the same rule. This includes archived specs saved as `specs/<name>.md` instead of `specs/<name>/spec.md`.
- List every requirement that the code does not meet and no change explains, for the owner to decide.
- Delete `## Traceability` sections and "this document details changes" notes, which belong to the change, not the main spec.
- Add a CI check that runs `openspec validate --specs --strict` on every PR, including Markdown-only PRs, with the CLI pinned to an exact version.
- Report requirement and scenario counts before and after for each spec, with a reason for each one dropped or merged.

### Out of Scope (non-goals)

- Application code.
- Files under `openspec/changes/archive/`.
- Checking requirements in specs that already pass validation, unless a lost requirement belongs there.
- Fixing code that does not meet its spec.
- Merging or renaming capabilities, except where a misplaced file or a lost requirement belongs in an existing spec.
- Changing the shared PR gate.

## What Changes

### New Capabilities

- `main-spec-validation` — every main spec passes strict validation, and CI fails a PR that breaks one.

### Modified Capabilities

- None through deltas. The PR edits the existing specs directly so that they match changes already archived; it introduces no new behavior. The design explains why deltas cannot be used.

## Risks

- Lost content / a requirement or scenario disappears in the rewrite / a script compares every requirement and scenario before and after, and each difference needs a recorded reason.
- Changed meaning / rewording or splitting alters a requirement / the agent review compares each reworded requirement with its original.
- Outdated behavior returns / a restored requirement was replaced by a later change under another name / the latest archived change and the current code both have to support it, and the review checks every restored requirement.
- Conflicts / other work edits the same files: `fix-campaign-template-seed` has an active delta for `template-seed-logic`, and session-combat#985 is open / merge from `main` before review and recheck the active deltas against the renamed requirements.
- Review size / the PR touches about 202 files / separate commits for restructuring, history, written text and CI.

## Open Questions

- None. No unresolved ambiguity remains: the owner decided on 2026-12-25 that both repos should end with the current behavior spec, and on 2026-12-26 that misplaced spec files are in scope.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
