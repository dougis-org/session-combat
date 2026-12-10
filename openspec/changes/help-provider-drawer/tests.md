---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 2, scenario: Provider exposes help actions): `openHelp()`/`closeHelp()` toggle `isOpen`; `slug`/`anchor` null by default
- [ ] T2 (task 2, scenario: Page content stays mounted): child counter survives open/close without remount
- [ ] T3 (task 2, scenario: Hook outside provider fails clearly): `useHelp()` throws naming `HelpProvider`
- [ ] T4 (task 4, scenario: Contextual articles are shown): "For This Page" lists resolver articles in order
- [ ] T5 (task 4, scenario: No contextual match hides the section): no heading when resolver returns nothing
- [ ] T6 (task 4, scenario: Role pill defaults from campaign role): DM / Player / All defaults per pathname and role
- [ ] T7 (task 5, scenario: Search filters by role): Player pill hides the `dm` article for "combat"
- [ ] T8 (task 5, scenario: Empty results message): "No guides match" with the query shown
- [ ] T9 (task 6, scenario: Deep link opens the section): `openHelp(slug, "concentration")` calls `scrollIntoView` on `#concentration`
- [ ] T10 (task 6, scenario: Back returns to the list): Back restores list with query and pill preserved
- [ ] T11 (task 6, scenario: Full guide link targets the slug): link `href` is `/help/dm/running-combat`
- [ ] T12 (task 6, scenario: Missing article shows fallback): fetch 404/failure shows "Could not load this guide", no scroll
- [ ] T13 (task 1, scenario: Known slug returns article content): route returns 200 with `title`, `html`, `headings`
- [ ] T14 (task 1, scenarios: Unknown slug returns 404, Slug is allowlisted): unknown and traversal slugs return 404 with no path detail
- [ ] T15 (task 7, scenario: Shortcuts tab lists groups): Global/Combat/Chat groups with `?`, `Esc`, `Enter`, `Shift+Enter`
- [ ] T16 (task 8, scenario: Footer stays visible in reader): footer with both actions outside the scroll region
- [ ] T17 (task 8, scenario: Feedback opens from footer): drawer closes and `FeedbackModal` opens
- [ ] T18 (task 9, scenario: Question mark opens help outside inputs): `?` on body opens drawer; `Shift+?` also
- [ ] T19 (task 9, scenario: Question mark is ignored in editable fields): parameterized over input, textarea, select, `contenteditable` and descendant; drawer closed, event not prevented
- [ ] T20 (task 9, scenario: Question mark is ignored while a modal is open): open `Modal` blocks `?`; Ctrl/Meta/Alt+`?` also ignored
- [ ] T21 (task 3, scenario: Focus is trapped and restored): Tab wraps in drawer; focus returns to trigger on close
- [ ] T22 (task 3, scenario: Escape closes only the drawer): keydown `defaultPrevented`; dock listener does not collapse
- [ ] T23 (task 3, scenario: Layout is responsive): panel has `w-full sm:w-[420px]`, `aria-modal`, titled dialog
- [ ] T24 (task 5, scenario: Index built once): Fuse constructed once across three open/close cycles; typing makes no fetch
- [ ] T25 (task 9, scenario: Shortcut listener cleaned up): unmount removes the document keydown listener
- [ ] T26 (task 6, scenario: Reader HTML comes only from the route response): reader HTML comes only from the route response, not from `openHelp` args or URL
- [ ] T27 (task 9, scenario: Question mark is ignored while the drawer is open): `?` with drawer open leaves query and reader state unchanged
- [ ] T28 (task 1, scenario: Unsafe markup is stripped): hostile fixture yields no `<script>`, `on*` attributes, or `javascript:` URL in route `html`
- [ ] T29 (task 8, scenario: Links degrade when the Help Center is unavailable): `helpCenterAvailable=false` renders `aria-disabled` controls with no `href`
- [ ] T30 (task 3, scenario: Focus is restored after programmatic or shortcut open): `openHelp()` and `?` open paths restore focus to the prior element on close
