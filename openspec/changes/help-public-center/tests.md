---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Browse groups by kind): `groupByKind` returns four kinds in order, items sorted by `order` then slug
- [ ] T2 (task 1, scenario: Empty section hidden): `groupByKind` omits kinds with no articles
- [ ] T3 (task 1, scenario: Role switcher filters): `filterByRole` keeps matching and `shared`, drops others; `all` keeps everything
- [ ] T4 (task 1, scenario: Workflow stepper neighbors): `getWorkflowNeighbors` returns prev/next within same top-level segment; none at ends; none for non-workflow (scenario: Non-workflow has no stepper)
- [ ] T5 (task 1, scenario: Related guides resolve): `getRelatedArticles` drops unknown slugs, preserves order
- [ ] T6 (task 2, scenario: Mobile layout collapses navigation): layout renders sidebar inside a disclosure and no `ProtectedRoute`
- [ ] T7 (task 2, scenario: Desktop shows three columns): layout classes show sidebar and TOC columns at `lg`/`xl`
- [ ] T8 (task 3, scenario: Search ranks results): typing "concentration" lists title match first with `/help/<slug>` links
- [ ] T9 (task 3, scenario: No results message): unmatched query shows message and hides browse
- [ ] T10 (task 3, scenario: Clearing search restores browse): clearing query restores cards and sections
- [ ] T11 (task 3, scenario: Role switcher filters): selecting Player hides dm article, keeps shared
- [ ] T12 (task 3, scenario: Role switcher state is exposed): `aria-pressed` reflects selection
- [ ] T13 (task 3, scenario: Quickstart cards link): both cards have correct hrefs
- [ ] T14 (task 3, scenario: Missing quickstart hides card): absent article omits card, no error
- [ ] T15 (task 3, scenario: Browse groups by kind): four labelled sections rendered
- [ ] T16 (task 4, scenario: Sidebar lists categories): sidebar groups non-empty kinds with links
- [ ] T17 (task 4, scenario: Current article marked): only current entry has `aria-current="page"`
- [ ] T18 (task 4, scenario: TOC links to headings): TOC anchors match heading ids
- [ ] T19 (task 4, scenario: No headings omits TOC): no region when no h2/h3
- [ ] T20 (task 4, scenario: Role badges render): DM and Admin badges, no Player
- [ ] T21 (task 4, scenario: Shared shows no badge): none rendered
- [ ] T22 (task 4, scenario: Workflow stepper neighbors): stepper renders Previous/Next links; none at start
- [ ] T23 (task 4, scenario: Related guides resolve): footer lists existing only
- [ ] T24 (task 4, scenario: Feedback trigger opens modal): click opens `FeedbackModal`, close restores focus
- [ ] T25 (task 4, scenarios: No emoji in chrome, Landmarks and TOC semantics; requirement: Accessible semantics): chrome text has no emoji; sidebar/TOC are distinct named `nav` landmarks
- [ ] T26 (task 5, scenario: Static params cover all articles): N entries mapping to slugs
- [ ] T27 (task 5, scenario: Metadata from article): title contains T, description equals S
- [ ] T28 (task 5, scenario: Unknown slug returns 404): `notFound` invoked
- [ ] T29 (task 5, scenario: Article public access): page module does not import `ProtectedRoute` or `useAuth`
- [ ] T30 (task 6, scenarios: Public access without sign-in, Article public access): logged-out `/help` and an article load with URL unchanged
- [ ] T31 (task 6, scenario: Search ranks results): e2e search returns and opens a result
- [ ] T32 (task 6, scenario: Role switcher filters): e2e role filter narrows list
- [ ] T33 (task 6, scenario: Mobile layout collapses navigation): 375px viewport has no horizontal scroll and disclosure navigates
- [ ] T34 (task 7, scenario: Articles prerendered): `npm run build` route output lists article paths as static
- [ ] T35 (task 7, scenario: No Markdown parser in the client bundle): client chunk check finds no `unified`/`remark`/`gray-matter`
- [ ] T36 (task 3, scenario: Landing metadata): `tests/unit/help/helpLanding.metadata.test.ts` asserts title contains "Help" and non-empty description
- [ ] T37 (task 3, scenario: Search is keyboard operable and labelled): search input has accessible name, role buttons focusable, results in DOM order
- [ ] T38 (tasks 1 and 3, scenario: Admin-only articles hidden): `isPublic` and landing exclude admin-only, keep mixed-role
- [ ] T39 (task 5, scenario: Static params cover all articles): admin-only article omitted from params and its page 404s
