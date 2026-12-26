---
name: tests
description: Tests for the change
---

# Tests

These are repeatable checks on tooling files, run before and after the refresh. No application tests are added.

## Test Cases

- [x] T1 (task 1, scenario: Reinstall changes nothing): a second install leaves `git status` clean
- [x] T2 (task 1, scenario: Description contains a colon): every copied `SKILL.md` parses as YAML; `pr-reviewer` fails before the refresh and passes after
- [x] T3 (task 2, scenario: Local skill survives an install): a local skill directory is unchanged after an install
- [x] T4 (task 3): the OpenSpec gate passes and the archived `dm-edit-chapter-guide-sections` change is unchanged
- [x] T5 (task 4, scenario: Documented command matches the script): the documented arguments match the script's usage line
- [x] T6 (task 5): `VERITY.md` contains standard v2
