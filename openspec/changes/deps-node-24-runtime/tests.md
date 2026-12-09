---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (tasks 1, 2; scenario: CI jobs use the engines Node major): every `node-version` in `.github/workflows/build-test.yml` equals one Node 24.x value; none starts with `22`
- [ ] T2 (tasks 1, 2; scenario: Docker image uses the engines Node major): `Dockerfile` `NODE_VERSION` matches `24.x.y` and equals the workflow value
- [ ] T3 (tasks 3, 5; scenario: Type definitions match runtime major): `npm ls @types/node` reports 24.19.4 or later 24.x; `tsc --noEmit` passes
- [ ] T4 (tasks 4, 5; scenario: Docker image uses the engines Node major): `docker build .` exits 0 including `npm ci`/`patch-package`; `node --version` in the image prints v24
- [ ] T5 (task 4; scenario: CI jobs use the engines Node major): unit, integration and build pass on Node 24
