## Context

- Touched: `app/providers.tsx` (adds `HelpProvider` inside `PreferencesProvider`), new `lib/components/help/*`, new `app/api/help/articles/[...slug]/route.ts`.
- Reused: `lib/components/FeedbackModal.tsx`, `lib/hooks/useIsDM.ts`, `lib/hooks/useAuth`, `radix-ui` `Dialog`, `fuse.js`, `lucide-react`.
- Consumed contracts (from #897/#898; re-verified at apply): the client-safe index entries come from the server-only `getSearchIndex()`, which the client reaches through a new read-only `GET /api/help/index` route (the registry uses `fs` and cannot be imported client-side); entries (`slug`, `title`, `summary`, `headings`, `keywords`, `roles`, `routes`); a role-filtered Fuse search helper (`all | dm | player`); `resolveContextualHelp(pathname, { isDM, isAdmin }, articles)` returning `{ primary, secondary }` (no matched anchor; callers pass index entries with `order` derived from index position); `getArticleBySlug` (server only).
- `CampaignChat` skips Escape events with `defaultPrevented`; `Modal` keeps a stack where only the topmost handles Escape.

## Goals / Non-Goals

- Goals: non-destructive overlay (no route change, no unmount of page content); keyboard and screen-reader accessible; no new dependencies.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Single provider hosts drawer and FeedbackModal

- Chosen: `HelpProvider` holds `{ isOpen, slug, anchor, feedbackOpen }` state, renders `HelpDrawer` and `FeedbackModal` as siblings of `children`. Alternative: each caller owns its modal (current NavBar pattern); rejected because #900/#901 would duplicate it. `openFeedback()` closes the drawer first so only one focus-trapping layer exists.
- Proposal element addressed: `HelpProvider` and `openFeedback()`.
- Requirements and testability: provider API and children stay mounted (spec: "Provider exposes help actions", "Page content stays mounted"); feedback handoff (spec: "Feedback opens from footer").

### Decision 2: Consume #897/#898 through one thin adapter

- Chosen: `lib/components/help/helpData.ts` re-exports only the contract functions listed in Context. Components import from the adapter, so contract drift is a one-file fix. Alternative: import registry modules directly; rejected for blast radius.
- Proposal element addressed: Dependencies on #897/#898; risk of contract drift.
- Requirements and testability: unit tests mock the adapter; contextual and search scenarios use it (spec: "Contextual articles are shown", "Search filters by role").

### Decision 3: Article body via read-only route handler

- Chosen: `GET /api/help/articles/[...slug]` validates the slug against the registry allowlist and returns `{ slug, title, html, headings }` from the server registry. Alternative: ship pre-rendered HTML in the client bundle; rejected because it bloats every page. Open question in proposal covers #897 shipping HTML itself.
- Sanitization: the route returns only HTML produced by #897's sanitizing pipeline (`rehype-sanitize`) and the route test feeds a hostile fixture to prove scripts, handlers and unsafe URLs are absent. Proposal element addressed: Inline article reader.
- Requirements and testability: reader loads and anchor jumps (spec: "Deep link opens the section", "Missing article shows fallback"); invalid slugs rejected (spec NFAC: "Slug is allowlisted").

### Decision 7: Help Center links gated by availability

- Chosen: `helpData.ts` exports `helpCenterAvailable` (true once #899 lands the `/help` route; apply Preparation checks this). When false, the footer and reader render disabled controls instead of links, avoiding 404s. Alternative: make #899 a hard dependency; rejected to avoid changing the epic's dependency graph.
- Proposal element addressed: pinned footer `/help` link and "Open full guide".
- Requirements and testability: spec "Links degrade when the Help Center is unavailable".

### Decision 4: Radix Dialog for focus, aria and Escape

- Chosen: `Dialog.Root` with `modal` default gives focus trap, `aria-modal`, scroll lock and focus restore. `onEscapeKeyDown` calls `event.preventDefault()` (Radix listens in capture phase, so the bubbling `CampaignChat` dock listener then sees `defaultPrevented` and skips) and closes the drawer through `closeHelp()`. Focus capture: `openHelp()` and the shortcut handler store `document.activeElement` in a provider ref at call time, and the drawer's `onCloseAutoFocus` focuses that element (falling back to `document.body`) instead of relying on a Radix trigger. Alternative: reuse `Modal` + `useFocusTrap`; rejected because it is centered and not a slide-over.
- Proposal element addressed: Accessible focus trap and Escape without conflicts.
- Requirements and testability: spec "Escape closes only the drawer", "Focus is trapped and restored", "Layout is responsive".

### Decision 5: Role resolved lazily and scoped to the campaign route

- Chosen: while open, a small child component reads `usePathname()`, extracts a campaign id from `/campaigns/<id>...`, and calls `useIsDM(id)`; it is not mounted for non-campaign paths (`isDM = false`) or when the drawer is closed. Role pill default: `DM` if `isDM`, `Player` inside a campaign otherwise, else `All`. Alternative: always-on `useIsDM` in provider; rejected (empty-id fetch, extra request).
- Proposal element addressed: role-ranked contextual help.
- Requirements and testability: spec "Role pill defaults from campaign role".

### Decision 6: Global shortcut gating in one pure helper

- Chosen: `isEditableTarget(el)` returns true for `input`, `textarea`, `select`, `[contenteditable]` and their descendants; the listener ignores modified keys (Ctrl/Meta/Alt), repeat, and events from editable targets, and ignores `?` while another dialog is open (`document.querySelector('[role="dialog"][aria-modal="true"]')` outside the drawer). Alternative: per-input handlers; rejected as unscalable.
- Proposal element addressed: global `?` shortcut gated outside inputs.
- Requirements and testability: spec "Question mark opens help outside inputs", "Question mark is ignored in editable fields".

## Risks / Trade-offs

- Fuse index built once via `useMemo` at first open; trade-off is a one-time cost on first open, mitigated by keeping the index small and client-safe.
- Shortcut table is a static constant in code; it can drift from the future `reference/keyboard-shortcuts` article. Mitigation: #904 links the article from the tab.

## Rollback / Mitigation

- Trigger: regression in focus, Escape or shortcuts after merge. Steps: revert the PR (removes provider, drawer, route; no data migration). Verify: `npm run test:unit` and a smoke load of `/combat`.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code and re-push; never waive or lower a gate.
- If security checks fail: stop, fix (route input validation is the main surface), re-run.
- If required reviews are blocked/stale: resolve every thread; ping the reviewer once, then escalate to the user.
- Escalation path and timeout: after two failed fix iterations, or 24 hours blocked, escalate to the user.

## Open Questions

- See proposal (rendered HTML source; admin flag).
