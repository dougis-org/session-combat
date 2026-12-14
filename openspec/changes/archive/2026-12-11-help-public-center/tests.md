---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (task 1, scenario: Browse groups by kind): `groupByKind` returns four kinds in order, items sorted by `order` then slug
- [x] T2 (task 1, scenario: Empty section hidden): `groupByKind` omits kinds with no articles
- [x] T3 (task 1, scenario: Role switcher filters): `filterByRole` keeps matching and `shared`, drops others; `all` keeps everything
- [x] T4 (task 1, scenario: Workflow stepper neighbors): `getWorkflowNeighbors` returns prev/next within same top-level segment; none at ends; none for non-workflow (scenario: Non-workflow has no stepper)
- [x] T5 (task 1, scenario: Related guides resolve): `getRelatedArticles` drops unknown slugs, preserves order
- [x] T6 (task 2, scenario: Mobile layout collapses navigation): layout renders sidebar inside a disclosure and no `ProtectedRoute`
- [x] T7 (task 2, scenario: Desktop shows three columns): layout classes show sidebar and TOC columns at `lg`/`xl`
- [x] T8 (task 3, scenario: Search ranks results): typing "concentration" lists title match first with `/help/<slug>` links
- [x] T9 (task 3, scenario: No results message): unmatched query shows message and hides browse
- [x] T10 (task 3, scenario: Clearing search restores browse): clearing query restores cards and sections
- [x] T11 (task 3, scenario: Role switcher filters): selecting Player hides dm article, keeps shared
- [x] T12 (task 3, scenario: Role switcher state is exposed): `aria-pressed` reflects selection
- [x] T13 (task 3, scenario: Quickstart cards link): both cards have correct hrefs
- [x] T14 (task 3, scenario: Missing quickstart hides card): absent article omits card, no error
- [x] T15 (task 3, scenario: Browse groups by kind): four labelled sections rendered
- [x] T16 (task 4, scenario: Sidebar lists categories): sidebar groups non-empty kinds with links
- [x] T17 (task 4, scenario: Current article marked): only current entry has `aria-current="page"`
- [x] T18 (task 4, scenario: TOC links to headings): TOC anchors match heading ids
- [x] T19 (task 4, scenario: No headings omits TOC): no region when no h2/h3
- [x] T20 (task 4, scenario: Role badges render): DM and Admin badges, no Player
- [x] T21 (task 4, scenario: Shared shows no badge): none rendered
- [x] T22 (task 4, scenario: Workflow stepper neighbors): stepper renders Previous/Next links; none at start
- [x] T23 (task 4, scenario: Related guides resolve): footer lists existing only
- [x] T24 (task 4, scenario: Feedback trigger opens modal): click opens `FeedbackModal`, close restores focus
- [x] T25 (task 4, scenarios: No emoji in chrome, Landmarks and TOC semantics; requirement: Accessible semantics): chrome text has no emoji; sidebar/TOC are distinct named `nav` landmarks
- [x] T26 (task 5, scenario: Static params cover all articles): N entries mapping to slugs
- [x] T27 (task 5, scenario: Metadata from article): title contains T, description equals S
- [x] T28 (task 5, scenario: Unknown slug returns 404): `notFound` invoked
- [x] T29 (task 5, scenario: Article public access): page module does not import `ProtectedRoute` or `useAuth`
- [x] T30 (task 6, scenarios: Public access without sign-in, Article public access): logged-out `/help` and an article load with URL unchanged
- [x] T31 (task 6, scenario: Search ranks results): e2e search returns and opens a result
- [x] T32 (task 6, scenario: Role switcher filters): e2e role filter narrows list
- [x] T33 (task 6, scenario: Mobile layout collapses navigation): 375px viewport has no horizontal scroll and disclosure navigates
- [x] T34 (task 7, scenario: Articles prerendered): `npm run build` route output lists article paths as static
- [x] T35 (task 7, scenario: No Markdown parser in the client bundle): client chunk check finds no `unified`/`remark`/`gray-matter`
- [x] T36 (task 3, scenario: Landing metadata): `tests/unit/help/helpLanding.metadata.test.ts` asserts title contains "Help" and non-empty description
- [x] T37 (task 3, scenario: Search is keyboard operable and labelled): search input has accessible name, role buttons focusable, results in DOM order
- [x] T38 (tasks 1 and 3, scenario: Admin-only articles hidden): `isPublic` and landing exclude admin-only, keep mixed-role
- [x] T39 (task 5, scenario: Static params cover all articles): admin-only article omitted from params and its page 404s
