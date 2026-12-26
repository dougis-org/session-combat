# Tasks

Process (worktree, issue lifecycle, pre-commit review, PR triage, archive) is defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: assigned agent | Reviewer(s): separate Devin review session, repo owner | Required approvals: owner approves these artifacts before apply

## Preparation

- [x] Enter the worktree `.worktrees/update-openspec-shared`, check out the PR branch, merge `main`, and confirm it is pushed

## Preflight

- [x] Confirm a separate Devin review session can be started. The owner approved it in place of `pr-review-toolkit:review-pr` until TOOLS-10 and TOOLS-7 are built. If it cannot start, halt and ask the owner.

## Execution

PR #985 already contains an earlier refresh. These tasks bring it up to date.

- [x] 1. Update the `.github/openspec-shared` submodule to a commit that includes openspec-shared #29 and run its update script — verify: a second run leaves `git status` clean; tests: T1, T2
- [x] 2. Confirm local files survive and the manifest is committed — verify: a scratch local skill is unchanged after an install, then remove it; tests: T3
- [x] 3. Remove `openspec/changes/dm-edit-chapter-guide-sections/` and leave the archived copy unchanged — verify: the path is gone and `git diff origin/main -- openspec/changes/archive` is empty; tests: T4
- [x] 4. Correct the `opsx:init-change` line in `tasks-instructions.json` — verify: it matches the usage line in `scripts/init-change.sh`; tests: T5
- [x] 5. Confirm `VERITY.md` still has the standard v2 update — verify: `git diff origin/main -- VERITY.md`; tests: T6

## Pre-Commit Code Review

- [x] Run `openspec-review-code` before every commit and apply the clearly-correct findings (apply skill, step 8)

## Validation

- [x] Run `openspec validate update-openspec-shared --strict` and the repo's CI-equivalent checks, and make them pass before pushing (apply skill, step 7)

## PR and Merge

- [x] Update the description of PR #985: reference TOOLS-17 and name this change
- [x] Drive it to merge with the `pr-reviewer` skill, with auto-merge on once the review is clean

## Traceability

- Copied files match the pinned version -> Reinstall changes nothing -> 1
- Copied skills have valid metadata -> Description contains a colon -> 1
- Installs keep local files -> Local skill survives an install -> 2
- References to shared tooling resolve -> Documented command matches the script -> 4

## Post-Merge

- [x] Run `/opsx:archive`
