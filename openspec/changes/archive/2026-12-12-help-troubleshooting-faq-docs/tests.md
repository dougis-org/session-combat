---
name: tests
description: TDD test cases for help-troubleshooting-faq-docs (#907)
---

# Tests

Strict TDD per task: failing test first, minimal authoring to pass, refactor. Every case maps to a task in `openspec/changes/help-troubleshooting-faq-docs/tasks.md` and a scenario in `openspec/changes/help-troubleshooting-faq-docs/specs/help-troubleshooting-docs/spec.md`.

## Test Cases

- [ ] T1 (task 1, scenario: `D&D Beyond troubleshooting article documents all four failure modes`): `getArticleBySlug("troubleshooting/dndbeyond-import-and-sync")` returns an article (`kind: "troubleshooting"`, `order: 1`, `roles: ["player", "shared"]`) whose frontmatter `anchors` keys (rendered as heading ids) and body each include one distinctive literal per mode, covering private sheet failures (Public privacy setting), normalization warnings, duplicate-name conflict handling, and destructive re-sync resetting HP and local edits.
- [ ] T2 (task 1, scenario: `D&D Beyond troubleshooting article resolves on character routes`): `resolveContextualHelp` returns `troubleshooting/dndbeyond-import-and-sync` in `primary` or `secondary` for `/characters` and `/characters/char-1` when `viewer` is `{ isDM: false, isAdmin: false }`.
- [ ] T3 (task 2, scenario: `Dice and chat troubleshooting article documents all six system boundaries`): `getArticleBySlug("troubleshooting/dice-and-session-chat")` returns an article (`kind: "troubleshooting"`, `order: 2`, `roles: ["shared"]`) whose frontmatter `anchors` keys (rendered as heading ids) and body each include one distinctive literal per mode, covering the active-session gate for `"Send to session chat"`, instant `d%` roll without modifier, `>15` dice visual cap (`+{N} more` with exact total), WebGL fallback and `/profile` animation preferences, SSE `"Reconnecting…"` recovery, and `group` FAB roll visibility.
- [ ] T4 (task 2, scenario: `Dice and chat troubleshooting article resolves on session and profile routes`): `resolveContextualHelp` returns `troubleshooting/dice-and-session-chat` in `primary` or `secondary` for `/campaigns/c1/sessions`, `/campaigns/c1/combat`, and `/profile` for both DM and Player viewers.
- [ ] T5 (task 3, scenario: `Multiplayer troubleshooting article documents combat, party, recovery, and network boundaries`): `getArticleBySlug("troubleshooting/multiplayer-and-permissions")` returns an article (`kind: "troubleshooting"`, `order: 3`, `roles: ["shared"]`) whose frontmatter `anchors` keys (rendered as heading ids) and body each include one distinctive literal per mode, covering per-user combat state on `/campaigns/[id]/combat`, party character attachment on the `Members` tab (`PartyMembershipPanel`), `Force end (recovery)` for stuck sessions, and active online/network requirements.
- [ ] T6 (task 3, scenario: `Multiplayer troubleshooting article resolves on campaign and invitation routes`): `resolveContextualHelp` returns `troubleshooting/multiplayer-and-permissions` in `primary` or `secondary` for `/campaigns`, `/campaigns/c1`, and `/invitations` when `viewer` is `{ isDM: false, isAdmin: false }`.
- [ ] T7 (task 4, scenario: `Monsters and spells troubleshooting article documents copy-first, JSON import, boss actions, and Open5e sync`): `getArticleBySlug("troubleshooting/monsters-and-spells")` returns an article (`kind: "troubleshooting"`, `order: 4`, `roles: ["dm", "shared"]`) whose frontmatter `anchors` keys (rendered as heading ids) and body each include one distinctive literal per mode, covering read-only Global monsters (`Copy` first), JSON upload validation (5 MB max, `[...]` or `{"monsters":[...]}`) and duplicate skipping, Legendary and Lair action authoring via JSON, and Admin-only Open5e sync.
- [ ] T8 (task 4, scenario: `Monsters and spells troubleshooting article resolves on monster and spell routes`): `resolveContextualHelp` returns `troubleshooting/monsters-and-spells` in `primary` or `secondary` for `/monsters`, `/monsters/import`, `/spells`, and `/spells/import` when `viewer` is `{ isDM: true, isAdmin: false }`.
- [ ] T9 (task 6, scenario: `All troubleshooting articles pass contentIntegrity.test.ts independently`): `tests/unit/help/contentIntegrity.test.ts` reports zero violations across `checkFrontmatter`, `checkRelated`, `checkInternalLinks`, `checkRoutes`, `checkVoice`, and `checkUniqueness` with only `shared/help-system-overview.md` and the four `troubleshooting/*.md` files on disk (plus any docs already on `main`).
- [ ] T10 (task 6, scenario: `All troubleshooting articles satisfy brand voice and schema limits`): Every troubleshooting article satisfies `HelpArticleMetaSchema` (`title` 3–90 chars, `summary` 10–200 chars, anchor `tip` <= 260 chars) and passes `checkVoice` with zero emoji and zero non-callout exclamation marks.
- [ ] T11 (task 5, scenario: `Regenerated lib/help/topics.ts matches disk slugs and frontmatter tips`): `tests/unit/help/topics.test.ts` passes with `{ missing: [], extra: [] }` from `findTopicDrift` and `HELP_TIPS` matching on-disk frontmatter titles, summaries, and anchors for all four troubleshooting slugs.
- [ ] T12 (task 6, scenario: `Rendered troubleshooting HTML strips raw unsafe markup`): Rendering each of the four troubleshooting articles via `renderHelpMarkdown` produces HTML containing a heading `id` for every frontmatter `anchors` key (the same keys asserted in T1, T3, T5, T7) and no `<script`, `onerror=`, `onload=`, or `javascript:` URI sequences.
- [ ] T13 (task 5, scenario: `Topic generation is deterministic and idempotent`): Running `node scripts/generate-help-topics.js` a second time without modifying `content/help/` leaves the checksum of `lib/help/topics.ts` identical to its checksum captured before that second run.

### Assertion mechanism for T1, T3, T5, T7

Each article's frontmatter `anchors` MUST have one key per failure mode (rendered as a heading id), and the body MUST contain one distinctive literal per mode, asserted with `toContain`:

- T1: `Public`, `warning` (normalization warnings), `duplicate`, `re-sync`, `HP`
- T3: `Send to session chat`, `d%`, `+{N} more`, `WebGL`, `Reconnecting…`, `group`
- T5: `/campaigns/[id]/combat`, `Members`, `Force end (recovery)`, `online`
- T7: `Copy`, `5 MB`, `skipped` (duplicate skipping), `Legendary`, `Lair`, `Open5e`

Final literals are confirmed against live copy during each article task.
