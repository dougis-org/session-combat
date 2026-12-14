## GitHub Issues

- #902
- Part of #896 (epic: In-App Help Platform)

## Why

- Problem statement: Session Combat has no in-app help surface. `?` in `lib/components/NavBar.tsx` only opens `FeedbackModal`, and nothing lets a DM or Player look up rules, shortcuts or workflows without leaving the page.
- Why now / impact: Phase 1 (#897 content schema/registry/search index, #898 route-context resolver) defines the data contracts. Phase 2 UI work (#900 NavBar upgrade, #901 `HelpTip`) is blocked on a shared provider and drawer. Help must be reachable mid-combat without unmounting combat state or the `CampaignChat` SSE connection.
- Current vs desired behavior: Today there is no `HelpProvider`, no drawer and no global shortcut. Desired: any component calls `openHelp(slug?, anchor?)`; a right-side slide-over shows contextual articles, search, an inline reader and shortcuts; `?` opens it outside text fields.
- Constraints, assumptions, edge cases:
  - Depends on #897 and #898, both open and unimplemented at proposal time. This change consumes their contracts (see design.md, Decision 2) and cannot be applied until both are merged.
  - Tailwind dark stack (`gray-950`/`gray-900`/`gray-800`, `border-gray-700`), IBM Plex fonts, flat elevation. Radix is already installed (`radix-ui` 1.8.4); `fuse.js` is already installed.
  - `Escape` must not collapse `CampaignChat` (`lib/components/CampaignChat/useDockState.ts` skips events with `defaultPrevented`) and must respect the `Modal` stack.
  - `useIsDM(campaignId)` needs a campaign id and `HelpProvider` sits above the campaign layout, so role resolution must be lazy and campaign-scoped.
  - Edge cases: unknown slug or anchor, empty search, article fetch failure, `?` pressed while a modal is open, `?` typed in `contenteditable`.

## Scope

### In Scope

- `HelpProvider` + `useHelp()` in `lib/components/help/HelpProvider.tsx`, mounted in `app/providers.tsx`.
- `HelpDrawer` in `lib/components/help/HelpDrawer.tsx` (Radix `Dialog` slide-over): For This Page, search with `All`/`DM`/`Player` pills, inline reader with back, anchor jump and "Open full guide", Shortcuts tab, pinned footer.
- Global `?` / `Shift+?` listener gated outside text inputs, textareas, selects and `contenteditable`.
- Provider-owned `FeedbackModal` instance reachable via `openFeedback()`.
- Read-only `GET /api/help/articles/[...slug]` returning sanitized article HTML and headings so the client never ships a Markdown parser.
- Unit tests for provider, shortcut gating, search filtering, contextual resolution, reader and focus/Escape behavior.

### Out of Scope (non-goals)

- Content schema, registry, search index, `resolveContextualHelp` (#897, #898).
- Public `/help` pages (#899).
- NavBar `?` and `UserMenu` wiring (#900); this change does not edit `NavBar.tsx` or `UserMenu.tsx`.
- `HelpTip` popovers and `help` user preferences (#901).
- Authoring help articles (Phases 3-4).

## What Changes

- Add `lib/components/help/HelpProvider.tsx` (context, state, global shortcut, `FeedbackModal` host) and `lib/components/help/HelpDrawer.tsx` plus small sub-components under `lib/components/help/`.
- Edit `app/providers.tsx` to wrap children in `HelpProvider`.
- Add `app/api/help/articles/[...slug]/route.ts`.
- Add unit tests under `tests/unit/help/`.
- No data model, preference schema or existing-component changes.

## Risks

- Risk: #897/#898 contract drift before apply. Impact: compile errors or rework. Mitigation: design.md pins the exact imports consumed; apply starts by re-verifying them against merged code.
- Risk: Escape or focus conflicts with `Modal`, `CampaignChat`, or `FeedbackModal`. Impact: dock collapses or modals stack wrongly. Mitigation: drawer closes before `FeedbackModal` opens; tests cover Escape ordering.
- Risk: duplicate `members/me` fetch for role. Impact: extra request. Mitigation: role resolver mounts only while the drawer is open on a campaign route.

## Open Questions

- Does #897 export client-ready rendered article HTML? Needed from: #897 implementer; blocker for apply: no (default is the new article route in this change; if #897 ships HTML in its bundle, drop the route in apply and update design.md first).
- Does `useAuth` expose an admin flag for `resolveContextualHelp({ isAdmin })`? Needed from: code inspection at apply; blocker for apply: no (default `isAdmin: false`).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
