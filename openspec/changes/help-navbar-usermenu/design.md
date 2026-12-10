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

- Chosen: remove `FeedbackModal` and `isModalOpen` from NavBar; both UserMenu and the HelpDrawer footer (owned by #902) call `openFeedback()`. Alternative: keep a second modal instance in NavBar; rejected (two mounted modals, duplicated state).
- Proposal element addressed: preserve FeedbackModal access.
- Requirements and testability: feedback reachable in <= 2 clicks. Scenarios: "Send Feedback opens FeedbackModal from UserMenu", "FeedbackModal remains a single instance", "Feedback focus returns to UserMenu trigger".

### Decision 3: Test id migration

- Chosen: `?` becomes `help-button`; `feedback-button` moves to the UserMenu Send Feedback item (the feedback entry). Alternative: keep `feedback-button` on `?`; rejected (misnames a help control). No e2e spec references the id today, so only unit tests change.
- Proposal element addressed: preserve selectors / BREAKING note.
- Requirements and testability: scenario "Test ids are stable".

### Decision 4: UserMenu item order and focus handoff

- Chosen: Profile & Settings, Help Center (`Link` to `/help`), Send Feedback (`onSelect` -> `openFeedback()`), separator, Logout. Radix closes the menu on select and restores focus; the modal's own focus trap takes over.
- Proposal element addressed: Help Center and Send Feedback entries.
- Requirements and testability: scenarios "UserMenu lists help entries in order", "Help Center link target", "Menu is keyboard operable".

## Traceability

Kept here because `openspec validate --strict` warns on a Traceability section inside a delta spec.

| Requirement | Scenario | Task | Tests |
|---|---|---|---|
| NavBar question mark opens HelpDrawer | Question mark opens HelpDrawer | 1, 2, 5 | T1, T2, T11 |
| NavBar question mark opens HelpDrawer | Question mark hidden when not available | 2 | T3 |
| UserMenu exposes Help Center and Send Feedback | UserMenu lists help entries in order | 3 | T5 |
| UserMenu exposes Help Center and Send Feedback | Help Center link target | 3 | T6 |
| UserMenu exposes Help Center and Send Feedback | Send Feedback opens FeedbackModal from UserMenu | 3, 5 | T7, T12 |
| UserMenu exposes Help Center and Send Feedback | Menu is keyboard operable | 3 | T8 |
| Feedback remains reachable and accessible | FeedbackModal remains a single instance | 2, 4 | T9 |
| Feedback remains reachable and accessible | Test ids are stable | 2, 3, 4 | T10 |
| Feedback remains reachable and accessible | Feedback focus returns to UserMenu trigger | 5 | T13 |
| Help controls restore focus | Focus returns to trigger | 2, 5 | T4, T11 |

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
