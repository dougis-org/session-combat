## GitHub Issues

- #900 (Part of #896)

## Why

- Problem statement: Clicking `?` in `NavBar` opens only the bug/feature email form (`FeedbackModal`), so there is no 1-click path to contextual help, and `UserMenu` has no help or feedback entries.
- Why now / impact: #902 delivers `HelpProvider` and `HelpDrawer`; without wiring them into the shell they are unreachable by mouse. Phase 2 of #896 depends on this entry point.
- Current vs desired behavior: Today `?` (`data-testid="feedback-button"`, `aria-label="Send feedback"`) opens `FeedbackModal`. Desired: `?` opens the contextual `HelpDrawer`; `Help Center` and `Send Feedback` entries exist in `UserMenu`; feedback stays reachable in <= 2 clicks.
- Constraints, assumptions, edge cases: Hard gates: #902 and #899 (which delivers `/help`) MUST be merged before apply starts, so the Help Center item never links to a missing page. Depends on the #902 contract (`useHelp()` exposing `openHelp`, `openFeedback`, drawer state), which merges first. `NavBar` stays auth-gated, so the control is hidden when unauthenticated or loading. `FeedbackModal` behavior and API are unchanged.

## Scope

### In Scope

- `lib/components/NavBar.tsx`: `?` button opens `HelpDrawer` via `useHelp().openHelp()`; accessible name and test id updated.
- `lib/components/UserMenu.tsx`: add `Help Center` (link to `/help`) and `Send Feedback` (calls `openFeedback()`) menu items.
- Update unit tests (`tests/unit/components/NavBar.test.tsx`, `tests/unit/components/UserMenu.test.tsx`) and any e2e selectors.
- Preserve `FeedbackModal` accessibility and the `feedback-button` test id on the feedback entry.

### Out of Scope (non-goals)

- `HelpProvider`, `HelpDrawer`, `?` keyboard shortcut (#902).
- The `/help` pages (#899), `HelpTip` (#901).
- A `?` or Help link for unauthenticated users on auth pages (NavBar remains auth-gated).
- Changes to `FeedbackModal` internals or `/api/feedback`.

## What Changes

- `?` button: `onClick` calls `openHelp()`; `aria-label="Open help"`, `aria-haspopup="dialog"`, `data-testid="help-button"`. `NavBar` no longer owns `FeedbackModal` state.
- `UserMenu` items in order: Profile & Settings, Help Center, Send Feedback, separator, Logout. Send Feedback carries `data-testid="feedback-button"`; Help Center carries `data-testid="help-center-link"`.
- **BREAKING (internal only)**: the `?` button's `data-testid` changes from `feedback-button` to `help-button`; the old id moves to the UserMenu Send Feedback item. Existing tests are updated.

### Capabilities

#### New Capabilities

- `help-entry-points`: NavBar `?` opens HelpDrawer; UserMenu exposes Help Center and Send Feedback.

#### Modified Capabilities

- None as formal deltas. Existing capabilities affected and superseded by `help-entry-points`: `feedback-help-menu` (requirement "ADDED FeedbackModal opens on help button click": `?` now opens HelpDrawer) and `user-account-menu` (requirement "ADDED Account menu exposes logout": menu now has more than one item; "MODIFIED Navigation bar authenticated controls" notes the `?` feedback button). Their live headers carry a literal `ADDED`/`MODIFIED` prefix, so exact-match MODIFIED deltas cannot validate; they are hand-reconciled at archive (tasks.md Workflow follow-up).

## Risks

- #902 contract differs from assumed `useHelp()` shape / impact: rework / mitigation: tasks begin by verifying the merged contract and adjusting only the call sites.
- Feedback regression from moving modal ownership / impact: users lose feedback access / mitigation: FeedbackModal tests retained, new tests cover both entry paths.
- Dropdown-to-modal focus handoff (Radix returns focus to trigger) / impact: a11y regression / mitigation: scenario and test for focus restore.

## Open Questions

- Archive reconciliation: `openspec/specs/feedback-help-menu/spec.md` and `openspec/specs/user-account-menu/spec.md` need hand-merge (`--skip-specs`) so they stop contradicting `help-entry-points` (needed from: implementer, blocker for apply: no; tracked in tasks.md Workflow follow-up).
- Otherwise none: the 1-click `?` behavior is confirmed in `docs/help-platform-plan.md` section 8; unauthenticated help link is excluded as a non-goal. Assumes #902 mounts `FeedbackModal` inside `HelpProvider` (blocker for apply: yes, verified in task 1).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
