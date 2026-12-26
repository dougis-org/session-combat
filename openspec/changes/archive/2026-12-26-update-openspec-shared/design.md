## Context

- Relevant architecture / dependencies / interfaces touched: the `.github/openspec-shared` submodule, the skill, prompt, command and workflow copies for each agent, `openspec/config.yaml`, `openspec/schemas/`, `scripts/init-change.sh`, `VERITY.md` and `tasks-instructions.json`. PR #985 already contains an earlier refresh.

## Goals / Non-Goals

- Technical goals and non-goals beyond the proposal: no hand edits to copied files.

## Decisions

### Decision 1: Refresh with the install script

- Chosen: move the submodule to the `openspec-shared` commit that includes [openspec-shared #29](https://github.com/dougis-org/openspec-shared/pull/29), then run its update script. Alternative: patch the copied `pr-reviewer` files by hand, which the next install could overwrite.
- Proposal element addressed: update the submodule and copies; pick up the description fix.
- Requirements and testability: functional, running the script again changes nothing and all skill metadata parses.

### Decision 2: Commit the install manifest

- Chosen: commit `openspec/.openspec-shared-manifest`, so later installs know which entries they own. Without it, a renamed shared skill leaves its old copy behind.
- Proposal element addressed: installs keep files they did not create.
- Requirements and testability: functional, a local skill survives a test install.

### Decision 3: Remove the duplicate active change

- Chosen: delete `openspec/changes/dm-edit-chapter-guide-sections/`. It was archived on 2026-12-14 and its requirements are already in the main spec. Alternative: fix its validation errors, which would archive the same change twice.
- Proposal element addressed: remove the copy that fails the gate.
- Requirements and testability: functional, the gate passes and the archived copy is unchanged.

### Decision 4: Correct the documented command, not the script

- Chosen: change the `opsx:init-change` line in `tasks-instructions.json` to `<change-name> <JIRA|LINEAR|GITHUB> <KEY> [site]`. The script is a shared copy, so a local edit would be overwritten.
- Proposal element addressed: update `tasks-instructions.json`.
- Requirements and testability: functional, compare the line with the script's usage text.

## Risks / Trade-offs

- A refresh overwrites a local edit / repo-specific instructions are lost / review the full diff against `main` before pushing.

## Rollback / Mitigation

- Revert the PR. This restores the old submodule commit and copies. No data migration. Verify that `openspec validate` still runs.

## Operational Blocking Policy

- After two fix rounds on a blocked check or review, stop and ask the owner.

## Open Questions

- None.
