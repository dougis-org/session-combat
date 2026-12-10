---
name: tests
description: Tests for the help-navbar-usermenu change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Question mark opens HelpDrawer): `npx tsc --noEmit` passes with `useHelp` mocks typed from the merged #902 `useHelp` return type
- [ ] T2 (task 2, scenario: Question mark opens HelpDrawer): click `help-button` calls `openHelp` once with no args, `openFeedback` not called
- [ ] T3 (task 2, scenario: Question mark hidden when not available): no `help-button` when unauthenticated or loading
- [ ] T4 (task 2, scenario: Focus returns to trigger): `?` has `aria-haspopup="dialog"` and accessible name "Open help" (focus return itself is T11)
- [ ] T5 (task 3, scenario: UserMenu lists help entries in order): menu items read Profile & Settings, Help Center, Send Feedback, Logout
- [ ] T6 (task 3, scenario: Help Center link target): item has `href` `/help` and `help-center-link` id
- [ ] T7 (task 3, scenario: Send Feedback opens FeedbackModal from UserMenu): activating item calls `openFeedback` once and closes menu
- [ ] T8 (task 3, scenario: Menu is keyboard operable): keyboard-only sequence triggers `openFeedback`
- [ ] T9 (tasks 2 and 4, scenario: FeedbackModal remains a single instance): NavBar renders no feedback dialog; at most one exists after `openFeedback()`
- [ ] T10 (tasks 2-4, scenario: Test ids are stable): `help-button` is the `?`, `feedback-button` is the menu item; FeedbackModal unit suite still passes
- [ ] T11 (task 5, scenarios: Question mark opens HelpDrawer, Focus returns to trigger): Playwright — click `?` opens the drawer dialog, Escape closes and focus returns
- [ ] T12 (task 5, scenario: Send Feedback opens FeedbackModal from UserMenu): Playwright — user menu -> Send Feedback opens the feedback dialog within 2 clicks
- [ ] T13 (task 5, scenario: Feedback focus returns to UserMenu trigger): Playwright — UserMenu > Send Feedback > close modal, focus is on `user-menu-trigger`
