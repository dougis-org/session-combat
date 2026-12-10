## Context

- `lib/preferences/schema.ts` owns `PreferenceValues`, `DEFAULT_PREFERENCES`, `KEY_VALIDATORS` (single path -> validator map used by `resolvePreferences`, `validatePreferencePatch`, `sparseKnownValues`, `partitionPreferenceDelta`) and `cloneDefaults`.
- `lib/preferences/usePreferences.tsx` hard-codes a `PreferencePath` union and the `ALL_PATHS` list for sparse merging (`LEGACY_KEYS` needs no `help.*` entry); both must gain `help.*` or new keys will not sync.
- `partitionPreferenceDelta` already compares by `JSON.stringify` to the default, so an empty `dismissedTips` array is routed to `$unset` with no new code.
- `app/api/me/preferences` validates through `validatePreferencePatch`; no route change.
- `radix-ui` 1.8.4 is installed and used as `import { DropdownMenu } from 'radix-ui'` in `lib/components/UserMenu.tsx`.
- Assumed contracts (unmerged): #897 `HelpTopicId` + per-topic anchor type with `tip`; #902 `HelpProvider` action to open the drawer at a slug and anchor.

## Goals / Non-Goals

- Goals: compile-time failure for deleted topics/anchors; one place (frontmatter) for tip copy; hints toggle never removes primary actions.
- Non-goals: see proposal.

## Decisions

### Decision 1: Generic, compile-time-checked `HelpTip` props

- Chosen: `HelpTip<T extends HelpTopicId>` takes `topicId: T` and optional `anchor?: HelpAnchorId<T>`, both imported from the #897 registry types. Tip text is read synchronously from the build-time registry (`anchors[anchor].tip`, falling back to the article `summary` when no anchor). Alternative: string props validated at runtime — rejected, fails the acceptance criterion that deleted topics break `tsc`.
- Proposal element addressed: HelpTip.
- Requirements and testability: functional; type-level test via `// @ts-expect-error` on an unknown topic; scenarios "Tip shows frontmatter copy", "Unknown topic fails type check".

### Decision 2: Radix Popover with keyboard contract

- Chosen: `Popover.Root/Trigger/Portal/Content` from `radix-ui`; trigger is a `<button type="button">` with `aria-label="Help: <title>"`. Radix supplies Enter/Space open, Escape close with focus return, and Tab order. "Read more" is a button calling the #902 open action with slug + anchor, then closing the popover. Alternative: `Tooltip` — rejected, tooltips are not keyboard-activatable for the Read more action.
- Proposal element addressed: HelpTip, keyboard accessibility.
- Requirements and testability: functional + accessibility; scenarios "Keyboard opens and closes tip", "Read more opens drawer at anchor".

### Decision 3: `help` preference domain with strict validators

- Chosen: add `help: { showInlineHints: boolean; dismissedTips: string[] }` with defaults `true` and `[]`. `isValidDismissedTips`: array, length <= `HELP_DISMISSED_TIPS_MAX` (50), every item a string matching `^[A-Za-z0-9][A-Za-z0-9:_./#-]{0,79}$`, no duplicates. `cloneDefaults` copies the array (`[...]`) so defaults are never shared mutable state; `DEFAULT_PREFERENCES.help.dismissedTips` is frozen. Alternative: a Zod schema — rejected, file uses plain validators throughout.
- Proposal element addressed: sparse-delta `help.*`.
- Requirements and testability: functional; unit tests in `tests/unit/lib/preferences/` on `validatePreferencePatch`, `resolvePreferences`, `partitionPreferenceDelta`; scenarios under `user-preferences` delta.

### Decision 4: Extend `usePreferences.tsx` path lists

- Chosen: add `'help.showInlineHints'` and `'help.dismissedTips'` to `PreferencePath` and the sparse-merge path list. Array values replace wholesale (last-write-wins), consistent with existing per-key semantics.
- Proposal element addressed: persistence across devices.
- Requirements and testability: functional; test that `setPreference('help.dismissedTips', [...])` appears in the debounced PATCH body (scenario "Help keys round-trip through setPreference").

### Decision 5: `useHelpHints` hook owns dismissal rules

- Chosen: `lib/components/help/useHelpHints.ts` returns `{ showInlineHints, dismissedTips, isDismissed, dismissTip, resetDismissed }`. `dismissTip` ignores invalid or already-present ids and, at the cap, drops the oldest entry so a dismissal is never silently lost. `setPreference` takes a whole value, so the hook keeps a ref to the latest list, updated synchronously on every write, and builds each write from it; two dismissals before a re-render both persist. Lists are only ever replaced via spread/filter, never mutated, since `DEFAULT_PREFERENCES.help.dismissedTips` is frozen and `DeepPartial` widens `string[]` (confirm `npm run typecheck` in task 1). Components and `/profile` share this hook. Alternative: call `setPreference` inline everywhere — rejected, duplicates cap logic.
- Proposal element addressed: dismissedTips, Help & Onboarding section.
- Requirements and testability: functional; scenarios "Dismiss at cap evicts oldest", "Invalid id is ignored", "Rapid dismissals both persist", "Reset dismissed tips".

### Decision 5b: HelpTip dismissal by `tipId`

- Chosen: optional `tipId` prop; when set, the popover shows "Dismiss tip" (calls `dismissTip`, closes) and the tip renders `null` if the id is in `help.dismissedTips`. Without `tipId` the tip is not dismissible. #905 supplies ids at call sites. Alternative: defer dismissal to #905 — rejected, it would leave `dismissedTips` unused by this change.
- Proposal element addressed: dismissedTips.
- Requirements and testability: functional; scenarios "Dismissed tip is not rendered", "Dismiss action hides tip".

### Decision 6: Hints off hides only non-essential surfaces

- Chosen: `HelpTip` renders `null` until `ready` (the provider starts from defaults, so rendering earlier would flash tips for users who turned hints off) and when `showInlineHints` is false. `EmptyStateGuide` always renders title, body and CTA, but omits the "How this works" trigger. `InlineHelpLink` always renders (explicit user-visible link, not a hint).
- Proposal element addressed: EmptyStateGuide, InlineHelpLink, veteran-DM toggle.
- Requirements and testability: functional; scenarios "Hints off hides tip", "No tip before preferences ready", "Empty state keeps CTA when hints off".

### Decision 7: Profile section reuses existing checkbox pattern

- Chosen: new `<section>` "Help & Onboarding" in `app/profile/page.tsx` using the same checkbox markup as Chat/Combat settings, plus a "Reset dismissed tips" button disabled when the list is empty, with a polite status line after reset.
- Proposal element addressed: Help & Onboarding section.
- Requirements and testability: functional; scenarios under `profile-settings` delta.

## Risks / Trade-offs

- Eviction of oldest dismissed id can re-show a long-dismissed tip; accepted, it beats silent failure and the cap is generous.
- Portal-rendered popover content complicates RTL queries; tests use `screen` (document-scoped).

## Rollback / Mitigation

- Trigger: preference sync or `/profile` regression. Steps: revert the PR commit. No migration: stored `help.*` keys are dropped by `resolvePreferences` as unknown. Verify `/profile` loads and existing dice/chat/combat prefs still persist.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code; never waive, lower or skip.
- If security checks fail: fix before push; escalate to the user if the gate looks wrong.
- If required reviews are blocked/stale: re-request; escalate after the second fix iteration.
- Escalation path and timeout: stop and report to the human owner after the second fix iteration.

## Open Questions

- Confirm #897/#902 export names (`HelpTopicId`, anchor type, open-help action) at apply start; adapt imports only, no design change expected.
