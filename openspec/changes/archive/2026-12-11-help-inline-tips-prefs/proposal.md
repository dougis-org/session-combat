## GitHub Issues

- #901 (Part of #896; blocked by #897 and #902)

## Why

- Problem statement: the Help platform (#896) plans inline tips and guided empty states, but no reusable primitive exists, and nothing records which tips a user dismissed or whether they want hints at all.
- Why now / impact: #905 (wire DM HelpTips) and #908 (onboarding checklists) both depend on these primitives and on the `help.*` preferences; building them once keeps copy single-sourced from article frontmatter (`anchors[id].tip`) and avoids per-surface popover code.
- Current vs desired behavior: today `PreferenceValues` has only `dice`, `chat`, `combat` and `/profile` has no help settings. Desired: typed `HelpTip`, `InlineHelpLink`, `EmptyStateGuide` components; a `help` preference domain (`showInlineHints`, `dismissedTips`) stored as sparse deltas; and a "Help & Onboarding" section on `/profile`.
- Constraints, assumptions, edge cases:
  - Assumes the #897 contract exports a compile-time `HelpTopicId` and a per-topic anchor type with `tip` copy, and the #902 contract exposes an `openHelp(slug, anchor?)` action from `HelpProvider`. Neither is merged yet; apply starts only after both land.
  - `dismissedTips` is bounded (max 50 entries, each a short id) to prevent document bloat.
  - Hints off must never hide the primary action of an empty state.
  - Tips must never block the live table: popover only, never modal.

## Scope

### In Scope

- `lib/components/help/HelpTip.tsx`: Radix `Popover` trigger, terse tip from frontmatter, optional "Read more" deep link into `HelpDrawer`.
- `lib/components/help/InlineHelpLink.tsx` and `lib/components/help/EmptyStateGuide.tsx`.
- `help` domain in `lib/preferences/schema.ts`, and `PreferencePath` / `ALL_PATHS` in `lib/preferences/usePreferences.tsx`.
- "Help & Onboarding" section in `app/profile/page.tsx`.
- Unit tests for components, preference validation and the profile section.

### Out of Scope (non-goals)

- Placing tips on real screens (#905) and onboarding checklists (#908).
- `HelpDrawer`, `HelpProvider`, registry and loader (#897, #902); authoring help content.
- Any API route changes: `/api/me/preferences` already validates through `validatePreferencePatch`.
- Data migration or schema version bump: new keys are additive and default-resolved.

## What Changes

- New component files under `lib/components/help/` plus a small `useHelpHints` hook (reads `help.*`, exposes `dismissTip`); `HelpTip` takes an optional `tipId` for per-tip dismissal.
- `PreferenceValues.help`, `DEFAULT_PREFERENCES.help`, `KEY_VALIDATORS` entries and `cloneDefaults` updated; `PreferencePath` and sparse-merge path list in `usePreferences.tsx` extended.
- `/profile` gains a "Help & Onboarding" section (inline-hints toggle, reset dismissed tips).

### Capabilities

- New Capabilities: `inline-help-primitives`
- Modified Capabilities: `user-preferences` (adds the `help` domain requirements), `profile-settings` (adds the Help & Onboarding section). Both are expressed as ADDED requirements, leaving existing requirements untouched.

## Risks

- Contract drift against #897/#902 (type names, `openHelp` signature) / rework of imports / mitigation: isolate those imports behind `lib/components/help/` and confirm names at apply start.
- Hard-coded path lists in `usePreferences.tsx` missed / new keys silently not synced / mitigation: spec scenario and test assert the `help.*` keys round-trip through `setPreference`.
- Unbounded or hostile `dismissedTips` / document bloat / mitigation: validator caps length, item size and charset; duplicates rejected.

## Open Questions

- Exact export names of `HelpTopicId`, anchor type and `openHelp` in #897/#902 (needed from: those PRs; blocker for apply: yes, resolved by merge order, not by a human decision).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
