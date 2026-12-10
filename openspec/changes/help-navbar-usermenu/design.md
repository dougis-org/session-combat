## Context

- `lib/components/NavBar.tsx` owns `FeedbackModal` state and renders the `?` button; `lib/components/UserMenu.tsx` is a Radix `DropdownMenu` with Profile and Logout.
- #902 provides `useHelp()` from `HelpProvider` (mounted in `app/providers.tsx`): `openHelp(slug?, anchor?)`, `closeHelp()`, `openFeedback()`, drawer state. `FeedbackModal` is mounted by the provider.

## Goals / Non-Goals

- Goals: thin wiring only; no new state in NavBar/UserMenu. Non-goals: see proposal.

## Decisions

### Decision 1: `?` calls `openHelp()` with no arguments

- Chosen: `onClick={() => openHelp()}`; drawer resolves page context itself. Alternative: NavBar computes the slug; rejected (duplicates #902 routing logic).
- Proposal element addressed: `?` opens contextual HelpDrawer.
- Requirements and testability: functional — drawer opens on one click; non-functional — focus returns to `?` on close. Scenario: "Question mark opens HelpDrawer".

### Decision 2: Move modal ownership to HelpProvider

- Chosen: remove `FeedbackModal` and `isModalOpen` from NavBar; both NavBar footer path and UserMenu call `openFeedback()`. Alternative: keep a second modal instance in NavBar; rejected (two mounted modals, duplicated state).
- Proposal element addressed: preserve FeedbackModal access.
- Requirements and testability: feedback reachable in <= 2 clicks. Scenarios: "Send Feedback opens FeedbackModal from UserMenu", "FeedbackModal remains a single instance".

### Decision 3: Test id migration

- Chosen: `?` becomes `help-button`; `feedback-button` moves to the UserMenu Send Feedback item (the feedback entry). Alternative: keep `feedback-button` on `?`; rejected (misnames a help control). No e2e spec references the id today, so only unit tests change.
- Proposal element addressed: preserve selectors / BREAKING note.
- Requirements and testability: scenario "Test ids are stable".

### Decision 4: UserMenu item order and focus handoff

- Chosen: Profile & Settings, Help Center (`Link` to `/help`), Send Feedback (`onSelect` -> `openFeedback()`), separator, Logout. Radix closes the menu on select and restores focus; the modal's own focus trap takes over.
- Proposal element addressed: Help Center and Send Feedback entries.
- Requirements and testability: scenarios "UserMenu lists help entries in order", "Help Center link target", "Menu is keyboard operable".

## Traceability

- Proposal "`?` opens HelpDrawer" -> Requirements "NavBar question mark opens HelpDrawer", "Help controls restore focus" -> Decision 1 -> Tasks 1, 2, 5 -> T1-T4, T11.
- Proposal "Help Center and Send Feedback in UserMenu" -> Requirement "UserMenu exposes Help Center and Send Feedback" -> Decision 4 -> Tasks 3, 5 -> T5-T8, T12.
- Proposal "Preserve FeedbackModal accessibility and test ids" -> Requirement "Feedback remains reachable and accessible" -> Decisions 2, 3 -> Tasks 2, 3, 4, 5 -> T9, T10.

## Risks / Trade-offs

- See proposal. Trade-off: NavBar tests must wrap in a `HelpProvider` or mock `useHelp`; mocking is used for unit tests.

## Rollback / Mitigation

- Trigger: help or feedback unreachable in production. Steps: revert the PR (no data migration); verify `?` opens feedback again and UserMenu shows the prior items.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code, never waive or skip; re-run locally then push.
- If security checks fail: block merge, fix findings, no waiver without explicit user approval.
- If required reviews are blocked/stale: resolve every thread, re-request review; escalate to the user after two fix iterations.
- Escalation path and timeout: escalate to the repository owner if blocked for more than one working day.

## Open Questions

- None. Verify the #902 `useHelp()` shape before implementation (task 1).
