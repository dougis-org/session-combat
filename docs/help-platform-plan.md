# Session Combat — In-App Help Platform & User Documentation Plan

> **Status:** Design & Planning Confirmed (ready for OpenSpec implementation; no code changes started)  
> **GitHub Project:** [In-App Help Platform & User Documentation (#11)](https://github.com/orgs/dougis-org/projects/11)  
> **Umbrella Tracking Issue:** [dougis-org/session-combat#896](https://github.com/dougis-org/session-combat/issues/896)  
> **Implementation Issues:** `#897` – `#911` (15 scoped OpenSpec-ready issues across 5 phases)

---

## 1. Executive Summary & Current-State Audit

Session Combat has grown from a single-user combat tracker into a multi-user campaign, content-prep, real-time chat, 3D dice, and D&D 5e tactical combat workspace spanning **20+ App Router pages**. Today, however, there is **no in-app help platform or user documentation**:

- Clicking `?` in [NavBar.tsx](../lib/components/NavBar.tsx#L56-L63) opens only [FeedbackModal.tsx](../lib/components/FeedbackModal.tsx) (a bug/feature email form).
- High-value mechanics are hidden behind undocumented workflows:
  - **Combat:** Concentration lives inside the `i` Detail Panel; custom damage effects require selecting a damage type in the HP Controls dropdown first; `Enter` = Damage and `Shift+Enter` = Heal/Set Temp; Temp HP silently ignores lower values; conditions expire only on round wrap; untyped damage bypasses resistances/immunities.
  - **Multiplayer Onboarding:** Inviting a player → accepting an invite → creating/importing a character → opening the campaign's `Members` tab → checking characters into `PartyMembershipPanel` has no guided choreography.
  - **Dice & Chat:** `"Send to session chat"` in [GlobalDiceFab.tsx](../lib/components/GlobalDiceFab.tsx) only appears while a DM has started an active session; `d%` rolls immediately without modifiers; pools over 15 dice visually cap at `15 + N more` while summing the full pool.
  - **Role Boundaries:** Players can click `/campaigns/[id]/combat` expecting live DM combat sync when combat state is currently per-user; pure players see DM-oriented empty states; `/spells` is absent from `NavBar`.

This plan defines:

1. A **scalable, code-adjacent documentation architecture** powered by a single source of truth that feeds full-page docs, a contextual slide-over drawer, inline popovers, and dismissible onboarding checklists.
2. **Primary user flows for Dungeon Masters and Players** mapped directly to the live application's routes and rules.
3. A **5-phase delivery roadmap** (including a parallel track of companion UX fixes uncovered during the audit) tracked in GitHub issues `#896`–`#911`.

---

## 2. Current Application Topology & Role Surface Map

### Route & Capability Matrix

| Surface | Route(s) | DM | Player | Admin | Key UX / Help Friction |
|---|---|---|---|---|---|
| **Auth & Account** | `/login`, `/register`, `/forgot-password`, `/reset-password` | Public | Public | Public | Hidden username charset/reserved-word rules on `/register`; no password checklist on `/reset-password`; no `returnTo` redirect |
| **Profile & Settings** | `/profile` | Personal | Personal | Personal | Duplicate `NavBar`; raw hex color inputs; no descriptions of settings; no account info/password edit |
| **Campaigns Hub** | `/campaigns` (root `/` redirects here) | Full CRUD, Active Dashboard, Catalog Copy | Accept/Decline invites, Player cards | Same | Pure players see DM empty state above player cards; no `Guide` shortcut on DM cards; Player cards link only to `Session Log` |
| **Invitations** | `/invitations` | N/A | Accept/Decline | Same | NavBar badge hidden at 0 and stale until reload; no post-accept CTA to enter campaign & assign character |
| **Campaign Members** | `/campaigns/[id]` | Search username, Invite/Remove, own party checkboxes | View roster, toggle own characters into parties | Same | `PartyMembershipPanel` has no instructional heading and no link to `/characters` when empty; no zero-result search feedback |
| **Sessions & Live Control** | `/campaigns/[id]/sessions` + header `SessionControl` | Start/End/Force-End live session; CRUD Session Logs + auto combat/NPC events + milestones | Read-only Session Journal | Same | Duplicate `SessionControl` rendered on `/sessions`; unexplained `Force end (recovery)`; empty state tells players to add a session |
| **Campaign Chat & Scenes** | Persistent drawer on `/campaigns/[id]/*` | Group / DM-Only / Whisper; `Push Scene` (5 MB image + caption) | Group / DM-Only / Whisper; fullscreen lightbox | Same | Whisper `@mention` resets to `group` on space; duplicate optimistic+SSE messages; `Escape` collapses entire drawer |
| **Prompt Builder** | `/campaigns/[id]/prompts` | Context-aware AI prompt templates (NPC, Location, Shop, Magic Item, Room) | *Currently visible (role leak)* | Same | Copy-paste workflow to external AI is unexplained; `GET /api/campaigns/[id]` exposes DM `notes` to players |
| **Content Library** | `/campaigns/[id]/library` | Per-user saved prompts + pasted AI responses + notes | Per-user (tab visible) | Same | Immediate delete with no confirm dialog; no search or push-to-chat |
| **Chapter Guide** | `/campaigns/[id]/guide` | Browse chapters, set current chapter, push `read-aloud` / `handout` to chat | Redirected to `/campaigns/[id]` | Same | DM can add, edit, delete and reorder sections; silent redirect on 404; not linked from `/campaigns` |
| **Characters** | `/characters`, `/characters/[id]` | CRUD own chars + D&D Beyond Import & Re-Sync | CRUD own chars + D&D Beyond Import & Re-Sync | Same | D&D Beyond requires Public sheet; Re-Sync does full destructive overwrite; Senses line format & ability cap (`max=20`) unexplained |
| **Parties** | `/parties` | CRUD own parties, link to campaign, pull shared member chars | CRUD own parties | Same | Shared members grouped by raw `ownerId`; non-owned characters render as `"Unknown"` on party cards |
| **Monsters** | `/monsters`, `/monsters/import` | CRUD personal, Copy global, JSON upload (5 MB) | Same | CRUD global + Open5e sync | Global read-only (must Copy first); Legendary/Lair actions authorable only via JSON; `/monsters/import` unlinked |
| **Spells** | `/spells`, `/spells/import` | Read-only reference (name, school, concentration) | Same | Open5e sync | Missing from `NavBar`; empty state tells non-admins to import; yellow `C` pill has no tooltip |
| **Encounters** | `/encounters`, `/campaigns/[id]/encounters` | Standalone CRUD; Campaign Create/Link/Edit/Unlink | Read-only view of campaign encounters | Same | Unlink vs Delete distinction; `QuickCombatantModal` shows empty Party tab; players can see encounter rosters |
| **Combat Tracker** | `/combat`, `/campaigns/[id]/combat` | Setup, Initiative wizard, HP/Typed Damage, Concentration, Conditions, Death Saves, Lair, Legendary, Targeting | Isolated per-user tracker (no DM sync) | Same | Steepest learning curve in app; hidden Concentration & Damage-Effect coupling; broken `ActiveCampaignBanner` |
| **Global Dice FAB** | All authenticated routes | `d4-d20` pool + modifier, instant `d%`, 3D animation, session chat send | Same | Same | Unlabeled modifier input; `d%` instant-roll surprise; active session gate for chat send; 15-die visual cap |

### Application Navigation & Scope Topology

```mermaid
flowchart TB
    Root["/ (Redirect to /campaigns)"] --> Auth{"Authenticated?"}
    Auth -->|No| PublicAuth["/login | /register | /forgot-password | /reset-password"]
    Auth -->|No| PublicHelp["/help & /help/[...slug] (NEW Public Help Center)"]
    Auth -->|Yes| Shell["Global App Shell (NavBar + GlobalDiceFab + HelpDrawer)"]

    Shell --> Campaigns["/campaigns (DM Active Dashboard + Player Cards + Catalog)"]
    Shell --> Invites["/invitations (Pending Invites)"]
    Shell --> Prep["Global Prep Libraries"]
    Shell --> StandaloneCombat["/combat (Standalone Combat + ActiveCampaignBanner)"]
    Shell --> Profile["/profile (Dice / Chat / Combat / Help Preferences)"]
    Shell --> PublicHelp

    Prep --> Characters["/characters & /characters/[id] (Manual + D&D Beyond)"]
    Prep --> Parties["/parties (Roster Grouping + Campaign Link)"]
    Prep --> Monsters["/monsters & /monsters/import (Personal / Global / JSON / Open5e)"]
    Prep --> Spells["/spells & /spells/import (SRD Reference / Open5e)"]
    Prep --> Encounters["/encounters (Standalone Encounters)"]

    Campaigns --> CampShell["/campaigns/[id] Layout (SessionControl + Persistent CampaignChat SSE)"]
    CampShell --> Members["Members Tab (/campaigns/[id] — Invites & PartyMembershipPanel)"]
    CampShell --> Sessions["Sessions Tab (/campaigns/[id]/sessions — Journal & Milestones)"]
    CampShell --> Prompts["Prompts Tab (/campaigns/[id]/prompts — DM Only Target)"]
    CampShell --> Library["Library Tab (/campaigns/[id]/library — Saved Responses)"]
    CampShell --> CampEnc["Encounters Tab (/campaigns/[id]/encounters — Linked Roster)"]
    CampShell --> CampCombat["Combat Tab (/campaigns/[id]/combat — Campaign Combat)"]
    CampShell --> Guide["Guide Tab (/campaigns/[id]/guide — DM Only Read-Aloud & Handouts)"]
```

---

## 3. Scalable Help Platform & Documentation Architecture

### 3.1 Core Architectural Principles

1. **Single Source of Truth, Code-Adjacent, Zero Drift:** Documentation lives in-repo under `content/help/**/*.md` with strict Zod-validated YAML frontmatter. PRs modifying a feature update its help article in the same diff; CI verifies links, routes, and schemas automatically.
2. **Zero New Heavy Infrastructure:** Uses dependencies already installed in [package.json](../package.json): Next.js 16 static generation, `zod`, `fuse.js`, `radix-ui`, `lucide-react`, and Tailwind CSS v4 (plus lightweight build-time Markdown parsing via `gray-matter` and `unified`). No external CMS, no runtime database collections for docs, and zero cold-start latency.
3. **Brand Voice & Visual Alignment ([docs/design-system/README.md](design-system/README.md)):**
   - **Tone:** "DM's clipboard" — terse, imperative, present-tense, second-person, written for a D&D 5e-fluent user. Never gloss basic 5e rules (HP, AC, CR); document **how Session Combat works** (controls, shortcuts, sync gates, permissions). Zero emoji, zero exclamation marks, zero marketing fluff.
   - **Visual System:** Flat Tailwind dark stack (`gray-950` / `gray-900` / `gray-800` / `gray-700`), `IBM Plex Sans` + `IBM Plex Mono` (shortcuts, dice notation, JSON keys), semantic role badges (`blue` = Player/Party, `red` = Enemy/Destructive, `purple` = Lair/Library, `yellow` = Initiative/DM callout).
4. **Never Interrupt the Live Table:** Help surfaces on demand via slide-over drawer (`HelpDrawer`), unobtrusive popovers (`HelpTip`), or full-page docs (`/help`)—never forced modal onboarding tours that block combat or drop SSE chat state.

### 3.2 System Architecture Diagram

```mermaid
flowchart LR
    subgraph Authoring["1. Code-Adjacent Content (Repo)"]
        MD["content/help/**/*.md (Frontmatter + Markdown)"]
    end

    subgraph Pipeline["2. Build-Time & CI Pipeline"]
        Zod["lib/help/schema.ts (Zod Frontmatter Validator)"]
        Loader["lib/help/registry.ts (Typed Loader + Safe Renderer)"]
        SearchIdx["Client Search Index (fuse.js JSON payload)"]
        RouteMap["lib/help/routeContext.ts (Route Pattern + Role Matcher)"]
        CITest["tests/unit/help/contentIntegrity.test.ts (Links, Routes, Voice)"]
    end

    subgraph State["3. Runtime Context & Preferences"]
        HelpCtx["HelpProvider (app/providers.tsx — openHelp, drawer state)"]
        RoleCtx["useIsDM & useAuth (Active Role Signal)"]
        Prefs["UserPreferences (help.dismissedTips, help.showInlineHints)"]
        Feedback["FeedbackModal (Preserved #650 Email Reporter)"]
    end

    subgraph Surfaces["4. Four Integrated UI Surfaces"]
        Center["/help & /help/[...slug] (Public Static Help Center)"]
        Drawer["HelpDrawer (Slide-Over Contextual Help + Search + Shortcuts)"]
        Inline["HelpTip & EmptyStateGuide (Radix Popover + Deep Link)"]
        Checklist["OnboardingChecklist (Dismissible DM & Player Cards)"]
    end

    MD --> Zod --> Loader
    Loader --> SearchIdx
    Loader --> RouteMap
    Loader --> CITest

    Loader --> Center
    SearchIdx --> Center
    SearchIdx --> Drawer
    RouteMap --> Drawer
    HelpCtx --> Drawer
    HelpCtx --> Feedback
    RoleCtx --> Drawer
    RoleCtx --> Checklist
    Inline --> HelpCtx
    Prefs --> Inline
    Prefs --> Checklist
```

### 3.3 Content Data Model & Two-Axis Taxonomy

To remain maintainable as features scale to 50+ articles, content is organized along two orthogonal axes:

1. **Audience / Role (`roles`):** `dm` | `player` | `shared` | `admin`
2. **Diátaxis Kind (`kind`):**
   - `workflow` — End-to-end task guides ("Run Live Combat", "Join a Campaign")
   - `reference` — Screen-by-screen capabilities, limits, and permissions
   - `quick-ref` — High-density scannable cheat sheets (Keyboard Shortcuts, 5e Automation Rules, Monster JSON Schema)
   - `troubleshooting` — Concrete failure modes and recovery steps

#### Frontmatter Schema (`lib/help/schema.ts`)

```ts
export const HelpArticleMetaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/),
  title: z.string().min(3).max(90),
  summary: z.string().min(10).max(200),
  roles: z.array(z.enum(['dm', 'player', 'shared', 'admin'])).min(1),
  kind: z.enum(['workflow', 'reference', 'quick-ref', 'troubleshooting']),
  routes: z.array(z.string()).default([]), // e.g. ["/combat", "/campaigns/*/combat"]
  keywords: z.array(z.string()).default([]),
  anchors: z.record(
    z.string(),
    z.object({
      title: z.string(),
      tip: z.string().max(260), // Single source for inline HelpTip popover body
    })
  ).optional(),
  order: z.number().int().nonnegative(),
  related: z.array(z.string()).default([]),
  lastVerifiedAgainst: z.string().optional(),
});
```

> [!TIP]
> The `anchors[anchorId].tip` field is a **separately authored** terse 1–2 sentence copy used by inline `HelpTip` popovers; it lives in the same frontmatter as the article it deep-links into but is NOT derived from the article body. Authors must update both the body section and the matching `tip` when a rule changes. This is enforced by review convention plus a build-time check that every `anchors` key matches a generated heading ID in the same article (see rendering pipeline), so a renamed or removed section fails the build rather than leaving a dead deep link.

#### Directory Layout (`content/help/`)

```text
content/help/
├── dm/
│   ├── quickstart.md
│   ├── campaigns-and-parties.md
│   ├── inviting-players.md
│   ├── monsters-and-encounters.md
│   ├── prompts-library-and-guide.md
│   ├── running-live-sessions.md
│   ├── combat-setup-and-initiative.md
│   ├── combat-hp-damage-and-concentration.md
│   └── combat-conditions-deathsaves-lair.md
├── player/
│   ├── quickstart.md
│   ├── characters-and-dndbeyond.md
│   └── joining-campaigns-and-parties.md
├── shared/
│   ├── account-and-preferences.md
│   ├── campaign-chat-and-dice.md
│   └── spell-reference.md
├── reference/
│   ├── keyboard-shortcuts.md
│   └── monster-json-schema.md
└── troubleshooting/
    ├── dndbeyond-import-and-sync.md
    ├── dice-and-session-chat.md
    ├── multiplayer-and-permissions.md
    └── monsters-and-spells.md
```

### 3.4 UI Integration Design

#### Surface 1 — Upgraded NavBar `?` Trigger & Contextual `HelpDrawer`

- **Entry points:**
  - Click `?` in [NavBar.tsx](../lib/components/NavBar.tsx) (opens `HelpDrawer` directly in 1 click).
  - Press `?` (`Shift+/`) anywhere outside form inputs/textareas/contenteditable elements.
  - Click `"Read more"` inside any inline `HelpTip` popover (opens `HelpDrawer` directly to that article + anchor).
  - `"Help Center"` and `"Send Feedback"` entries also added to [UserMenu.tsx](../lib/components/UserMenu.tsx).
- **Drawer anatomy (420px right-side Radix Dialog over subtle scrim, full-width on mobile):**
  1. **Search bar** (`fuse.js` instant search) + **Role filter pills** (`All` | `DM` | `Player`, auto-defaulted when inside a campaign via `useIsDM`).
  2. **For This Page** section — top 1–3 articles matched from `pathname` + role.
  3. **Tabs:** `Guides` | `Shortcuts` (mid-session keyboard shortcut table).
  4. **Inline Reader View** — reads full article inside the drawer with anchor jump & `"Open in Help Center"` link.
  5. **Pinned Footer:** `"Full Help Center (/help)"` link + `"Send Feedback / Report Bug"` button (triggers existing [FeedbackModal.tsx](../lib/components/FeedbackModal.tsx)).

#### Contextual Resolution Sequence

```mermaid
sequenceDiagram
    autonumber
    participant U as User (DM or Player)
    participant UI as Active Screen (/campaigns/:id/combat)
    participant HC as HelpProvider & RouteContext
    participant DM as useIsDM(campaignId)
    participant Reg as HelpRegistry & Fuse.js
    participant Drw as HelpDrawer (Radix Dialog)

    Note over U,UI: Active combat & CampaignChat SSE remain mounted
    U->>UI: Press "?" or click NavBar "?" or HelpTip "Read more"
    UI->>HC: openHelp(optionalSlug, optionalAnchor)
    HC->>DM: Read cached campaign role (isDM)
    HC->>Reg: resolveContextualHelp(pathname, isDM)
    Reg-->>HC: Ranked articles + matched anchor
    HC->>Drw: Open slide-over drawer (no route change)
    Drw-->>U: Render "For This Page" / target anchor + search
    opt User clicks "Send Feedback"
        U->>Drw: Click "Send Feedback / Report Bug"
        Drw->>HC: openFeedback() -> mounts FeedbackModal
    end
```

#### Surface 2 — Full-Page Public Help Center (`/help` & `/help/[...slug]`)

- **Publicly accessible** (not wrapped in `ProtectedRoute`), so unauthenticated users stuck on registration, password rules, or login can read help immediately.
- Landing page (`/help`): prominent search input, **DM Quickstart** and **Player Quickstart** hero cards, role switcher, and categorized directory (*Workflows*, *Reference*, *Quick Reference*, *Troubleshooting*).
- Article page (`/help/[...slug]`): left sidebar navigation, readable prose container (`max-w-3xl`), sticky right-hand "On This Page" TOC, workflow prev/next stepper, and related guides.

#### Surface 3 — Inline `HelpTip` Popovers (High-Friction Placement Matrix)

Placed **sparingly** only where the codebase has non-obvious behavior, respecting `preferences.help.showInlineHints`:

| Screen / Component | Control | Inline Tip Summary (Sourced from Frontmatter) | Deep-Link Anchor |
|---|---|---|---|
| `CombatSetupView` | Quick Entry "Start Combat" | Merges Quick Entry combatants with any selected Party and Encounter on the left. | `dm/combat-setup-and-initiative#quick-entry-merge` |
| `HpControls` | Damage / Heal / Temp | `Enter` applies Damage, `Shift+Enter` applies Heal/Temp. Temp HP keeps the higher value; untyped damage bypasses resistances. | `dm/combat-hp-damage-and-concentration#hp-shortcuts` |
| `DamageEffectsPanel` | `+ Add effect` | Select a damage type in the HP dropdown above to reveal Custom Resistance/Immunity/Vulnerability buttons. | `dm/combat-hp-damage-and-concentration#damage-effects` |
| `CombatantCard` / `CombatantDetailPanel` | `i` Detail Icon | Open Detail Panel to start or clear Concentration; taking damage while concentrating shows the CON Save DC banner. | `dm/combat-hp-damage-and-concentration#concentration` |
| `ConditionFormModal` | Duration field | Durations decrement once per full round wrap. Banished conditions remove the combatant from turn order and targeting. | `dm/combat-conditions-deathsaves-lair#condition-expiry` |
| `DeathSaveTracker` | Failure bubbles | Taking damage while downed adds 1 failure (instant death if `>= max HP`). Click a second failure manually for melee crits. | `dm/combat-conditions-deathsaves-lair#death-saves` |
| `SessionControl` | `Force end (recovery)` | Clears a stuck active session when normal End Session fails or a previous session was orphaned. | `dm/running-live-sessions#force-end` |
| `CampaignChat` | Visibility / Composer | Group sends to all members; DM-Only sends privately to the DM; Whisper targets one member via `@username`. | `shared/campaign-chat-and-dice#visibility` |
| `GlobalDiceFab` | Pool / `d%` / Chat toggle | `d4-d20` stage counts with a flat numeric modifier; `d%` rolls immediately. Chat send appears only during an active session. | `shared/campaign-chat-and-dice#dice-fab` |
| `app/characters/page.tsx` & `[id]` | D&D Beyond Import / Re-Sync | Sheet privacy must be set to Public on D&D Beyond. Re-Sync performs a full overwrite and resets current/temp HP and local edits. | `player/characters-and-dndbeyond#dndbeyond-import` |
| `PartyMembershipPanel` | Party character checkboxes | Check your characters here so the DM can include them when running combat for this campaign. | `player/joining-campaigns-and-parties#assign-party` |
| `ImportMonstersModal` | Upload JSON | Upload `[...]` or `{"monsters":[...]}` up to 5 MB. Duplicates are skipped; Legendary and Lair actions are authored via JSON. | `reference/monster-json-schema#schema` |

#### Surface 4 — Role-Aware Onboarding Checklists & Preference Persistence

- Extend [lib/preferences/schema.ts](../lib/preferences/schema.ts) with a `help` domain (sparse deltas, validated identically to `dice`/`chat`/`combat`):
  - `help.showInlineHints: boolean` (default `true`)
  - `help.dismissedTips: string[]` (bounded array of checklist/tip IDs, max 50 items)
- **Dismissible checklists** (never modal overlays; rendered as collapsed pills with a `done/total` count that expand on click, and laid out side by side on `/campaigns`):
  - **DM First-Session Checklist** on `/campaigns` (auto-detects completed steps from campaign/party/encounter state).
  - **Player Join & Play Checklist** on `/campaigns` and `/invitations` (guides Create/Import Character → Accept Invite → Assign Character on `Members` tab → Open Session Chat).
- `/profile` gains a **"Help & Onboarding"** section to toggle inline hints or reset dismissed checklists.

---

## 4. Primary User Flows — Dungeon Master (DM)

### End-to-End DM Session Lifecycle

```mermaid
flowchart LR
    subgraph Prep["Pre-Session Prep"]
        D1["1. Create or Copy Campaign (/campaigns)"] --> D2["2. Configure Chapters, Status & DM Notes"]
        D2 --> D3["3. Invite Players by Username (/campaigns/:id)"]
        D3 --> D4["4. Prep Monsters (/monsters) & Link Encounters (/campaigns/:id/encounters)"]
        D4 --> D5["5. Optional: Prompt Builder, Library & Chapter Guide"]
    end

    subgraph Live["Live Tabletop Session"]
        L1["6. Start Live Session (SessionControl)"] --> L2["7. Push Scenes via Chat or Chapter Guide"]
        L2 --> L3["8. Run Combat Loop (/campaigns/:id/combat)"]
        L3 --> L4["9. Live Chat, Shared Rolls & DM-Only Whispers"]
        L4 --> L5["10. End Session (SessionControl)"]
    end

    subgraph Wrap["Post-Session Wrap-Up"]
        W1["11. Log Session Journal (/campaigns/:id/sessions)"] --> W2["12. Review Auto Combat & NPC Events + Milestone Level-Up"]
        W2 --> W3["13. Advance Active Chapter & Update DM Notes"]
    end

    Prep --> Live --> Wrap --> Prep
```

### Detailed DM Flows to Document

1. **DM Flow 1 — Campaign Creation & World Setup (`dm/campaigns-and-parties.md`)**
   - Choosing between **New Campaign** vs copying a pre-built adventure from the **Global Campaign Catalog** (includes pre-populated chapters, encounters, and Chapter Guide where available).
   - Understanding automatic `"Main Party"` creation, campaign statuses (`planning` → `active` → `on-hold` → `completed`, and how `active` surfaces the campaign on the dashboard), drag-and-drop chapter reordering, the active chapter toggle, and DM Notes (10,000-char limit).
2. **DM Flow 2 — Inviting Players & Assembling the Party (`dm/inviting-players.md`)**
   - Searching players by username on `/campaigns/[id]` (`Members` tab) and tracking statuses (`Invited`, `Active`, `Declined`, `Removed`).
   - How players opt their characters into the campaign's party via `PartyMembershipPanel` vs how DMs add Travelling NPCs and Companions in `/parties`.
3. **DM Flow 3 — Content Prep: Monsters, Encounters, Prompts, Library & Chapter Guide (`dm/monsters-and-encounters.md`, `dm/prompts-library-and-guide.md`)**
   - **Monsters:** Personal vs Global library (`Copy` before editing), creating custom stat blocks, bulk JSON upload (5 MB max, downloadable template, duplicate skipping, authoring Legendary/Lair actions), and Admin Open5e sync.
   - **Encounters:** Building standalone encounters (`/encounters`) vs linking/creating/unlinking campaign encounters (`/campaigns/[id]/encounters`; clarifying Unlink keeps the encounter while Delete removes it).
   - **Prompts & Library:** Generating context-rich prompts (auto-injecting party roster, recent sessions, active chapter, optional DM notes) → copying to an external AI → saving and storing the returned response + notes in `/campaigns/[id]/library`.
   - **Chapter Guide:** Navigating chapters in `/campaigns/[id]/guide`, advancing `Current chapter`, distinguishing `Read aloud` / `Handout` / `DM only` blocks, and one-click `Push to players`.
4. **DM Flow 4 — Running a Live Session (`dm/running-live-sessions.md`)**
   - Starting a live session via `SessionControl` (creates a session log, activates `activeSessionId`, unlocks `"Send to session chat"` in `GlobalDiceFab` via SSE presence bridge).
   - Pushing visual/text scenes via `SceneComposer` (JPEG/PNG/WebP/GIF up to 5 MB) or Chapter Guide.
   - Managing live `CampaignChat` (pin, resize, full-height split pane, Group vs DM-Only vs Whisper) and ending sessions cleanly (plus when to use `Force end (recovery)`).
5. **DM Flow 5 — Running Combat (`dm/combat-setup-and-initiative.md`, `dm/combat-hp-damage-and-concentration.md`, `dm/combat-conditions-deathsaves-lair.md`)**
   - Full tactical loop illustrated below:

```mermaid
flowchart TD
    Setup["Combat Setup: Pick Encounter + Party Filter (or Quick Entry merge)"] --> Start["Start Combat"]
    Start --> Init["Initiative Auto-Wizard: Roll d20 (Adv/Bonus), Enter Roll, Enter Total, or Batch Roll Monsters"]
    Init --> Sort["Deterministic Sort: Unrolled -> Init Desc -> Lair/Player/Monster -> DEX -> Name"]
    Sort --> TurnStart["Turn Begins: Auto-Reset Legendary Actions & Scroll Active Card"]

    TurnStart --> ActionChoice{"DM Turn Actions"}
    ActionChoice -->|"Damage / Heal / Temp"| HP["Apply HP (Enter / Shift+Enter, Typed Damage Priority, Temp HP Non-Stack, Undo Stack)"]
    HP --> ConcCheck{"Concentrating & Damage > 0?"}
    ConcCheck -->|Yes| ConcBanner["Show CON Save DC max(10, floor(dmg/2)) (0 HP clears concentration)"]
    HP --> DownCheck{"Dropped to 0 HP?"}
    DownCheck -->|"Player"| DeathSave["DeathSaveTracker (3S/3F, Nat 20=1HP, Nat 1=2F, >=MaxHP=Instant Death)"]
    DownCheck -->|"Monster"| Defeated["Mark Defeated (Skipped in Turn Order)"]

    ActionChoice -->|"Target Chip"| TargetModal["TargetActionModal: Apply Damage or Condition to Target"]
    ActionChoice -->|"Conditions"| CondModal["Add Catalog/Custom Condition + Duration (Banished excludes from turns)"]
    ActionChoice -->|"Lair / Legendary"| BossActions["Spend Lair Charges (Init 20) or Legendary Actions"]
    ActionChoice -->|"Reinforcements"| MidAdd["Add Party/Enemy/Lair Mid-Combat (Auto-renumbers duplicates)"]

    ConcBanner --> DoneTurn["Click Current Turn (done)"]
    DeathSave --> DoneTurn
    Defeated --> DoneTurn
    TargetModal --> DoneTurn
    CondModal --> DoneTurn
    BossActions --> DoneTurn
    MidAdd --> DoneTurn

    DoneTurn --> WrapCheck{"Wrapped to Index 0?"}
    WrapCheck -->|Yes| RoundWrap["Increment Round & Decrement Condition Durations (Alert Expired)"]
    WrapCheck -->|No| EndCheck{"All Monsters <=0 HP or All Players Dead?"}
    RoundWrap --> EndCheck
    EndCheck -->|Yes| AutoEnd["Auto-Prompt: End Combat?"]
    EndCheck -->|No| TurnStart
    AutoEnd -->|"Confirm"| Complete["End Combat (Clear Undo Stack, Record Combat Events)"]
    AutoEnd -->|"Continue"| TurnStart
```

6. **DM Flow 6 — Post-Session Wrap-Up (`dm/running-live-sessions.md`)**
   - Opening `/campaigns/[id]/sessions` → reviewing auto-populated combat events and party NPC joins/leaves → adding summary & custom events → recording Milestone level-ups → advancing active chapter and updating DM Notes.

---

## 5. Primary User Flows — Player

### End-to-End Player Lifecycle

```mermaid
flowchart LR
    subgraph Setup["1. Account & Character Setup"]
        P1["Register & Set Username (/register)"] --> P2["Create Character or Import D&D Beyond (/characters)"]
        P2 --> P3["Customize Dice & Chat Prefs (/profile)"]
    end

    subgraph Join["2. Join Campaign & Party"]
        J1["See Invitations Badge (/invitations or /campaigns)"] --> J2["Accept Campaign Invite"]
        J2 --> J3["Open Campaign Members Tab (/campaigns/:id)"]
        J3 --> J4["Check Character into Party (PartyMembershipPanel)"]
    end

    subgraph Play["3. Live Tabletop Session"]
        S1["Open Campaign & Expand/Pin CampaignChat"] --> S2["View DM Scenes (Click for Fullscreen Lightbox)"]
        S2 --> S3["Send Group, DM-Only, or Whisper Messages"]
        S3 --> S4["Roll 3D Dice via GlobalDiceFab (Send to Session Chat when Active)"]
    end

    subgraph Between["4. Between Sessions"]
        B1["Read Session Journal & Milestones (/campaigns/:id/sessions)"] --> B2["Re-Sync D&D Beyond Sheet (/characters/:id)"]
        B2 --> B3["Look Up Spells (/spells)"]
    end

    Setup --> Join --> Play --> Between --> Play
```

### Detailed Player Flows to Document

1. **Player Flow 1 — Building, Importing & Re-Syncing Characters (`player/characters-and-dndbeyond.md`)**
   - Manual character sheet creation (multiclass rows, stats, skills, defenses, `sense range` newline format, actions) vs **D&D Beyond Import** (setting sheet privacy to Public, URL format, reviewing normalization warnings, resolving duplicate-name conflicts).
   - **D&D Beyond Re-Sync** on `/characters/[id]`: explicit callout that re-sync is a full destructive overwrite (resets current/temp HP, local edits, and active conditions).
2. **Player Flow 2 — Accepting Invites & Joining the Party (`player/joining-campaigns-and-parties.md`)**
   - Finding pending invites via the `Invitations (N)` badge in `NavBar` or the Invitations section on `/campaigns`.
   - Accepting the invite and completing the critical second step: opening the campaign's `Members` tab (`/campaigns/[id]`) and checking character(s) into the party via `PartyMembershipPanel` so the DM can pull them into combat.
3. **Player Flow 3 — Participating in a Live Session (`shared/campaign-chat-and-dice.md`)**
   - Using `CampaignChat` (pin, drag-resize, full-height split pane, scroll-up history, fullscreen scene lightbox, `Group` / `DM-Only` / `Whisper`).
   - Using `GlobalDiceFab`: staging `d4`–`d20` pools (up to 20 per die) + flat numeric modifier (`-999` to `+999`), instant `d%` percentile rolls, 15-die 3D animation cap (full total always accurate), and understanding that `"Send to session chat"` appears only while the DM has an active session running.
   - Reviewing Session Journal recaps and milestones (`/campaigns/[id]/sessions`).
4. **Player Flow 4 — Personal Settings, Spells & Current Boundaries (`shared/account-and-preferences.md`, `shared/spell-reference.md`, `troubleshooting/multiplayer-and-permissions.md`)**
   - Customizing 3D dice appearance, reduced-motion / animation toggle, chat pinning, and auto-scroll in `/profile`.
   - Using `/spells` as a standalone SRD spell reference (name, school, Concentration `C`).
   - **Explicit boundary documentation:** Clarifying that `/campaigns/[id]/combat` currently tracks per-user combat state (not a live spectator mirror of the DM's initiative board) and that live session features require an active network connection.

---

## 6. Companion UX Fixes Uncovered During Flow Audit

During codebase examination, several concrete bugs and UX dead ends surfaced that would otherwise force help docs to explain broken behavior. Rather than blocking the Help Platform or documenting bugs as "features", these are captured in **Phase 5** and sequenced alongside Phases 1–2 ahead of Phase 3–4 documentation authoring:

| Category | Finding in Codebase | Recommended Fix (Issue) |
|---|---|---|
| **Layout / Chrome** | [app/profile/page.tsx](../app/profile/page.tsx#L82) renders a second `<NavBar />` inside `RootLayout` | Remove duplicate `NavBar` & fix flex scroll container (`#909`) |
| **Layout / SSE** | [app/campaigns/[id]/sessions/page.tsx](../app/campaigns/%5Bid%5D/sessions/page.tsx#L433) renders a second `<SessionControl />` alongside `CampaignLayout` | Consolidate to single `CampaignLayout` header control (`#909`) |
| **Broken Banner** | [ActiveCampaignBanner.tsx](../lib/components/ActiveCampaignBanner.tsx#L32) reads `data.campaigns`, but `GET /api/campaigns` returns a raw array (never renders) | Parse array response & filter active member campaigns (`#909`) |
| **Discoverability** | `/spells` has no navigation link; Active DM campaign cards lack a `Guide` shortcut | Add navigation entry for `/spells` + `Guide` card link (`#909`) |
| **Chat Whisper Bug** | [useComposer.ts](../lib/components/CampaignChat/useComposer.ts#L42) resets `direct` whisper back to `group` the instant the user types a space after `@username` | Persist selected whisper recipient explicitly + add picker & keyboard nav (`#910`) |
| **Chat Optimistic Bug** | Optimistic `pending-*` message IDs never reconcile with SSE UUIDs (sender sees every message twice); `Escape` collapses drawer while dropdown is open | Reconcile optimistic IDs, surface send errors, scope `Escape` (`#910`) |
| **Dice Input Clarity** | `GlobalDiceFab` modifier input has no visible label/placeholder (mistaken for dice formula field) | Add visible `Mod` label & placeholder (`#910`) |
| **Role Leak & Onboarding** | `Prompts` tab shown to Players & `GET /api/campaigns/[id]` returns DM `notes` to Players; invite accept has no "Open Campaign" link; `PartyMembershipPanel` has no heading or `/characters` link; player empty states show DM prompts | Guard `Prompts` & strip DM `notes` for players; add post-accept campaign CTA, panel heading/`/characters` link, role-matched empty states (`#911`) |

---

## 7. Phased Roadmap, Dependencies & GitHub Issues

> [!NOTE]
> Every sub-issue below is sized to be executed as its own focused OpenSpec change (`/openspec:propose` → `/openspec:apply`) when implementation begins.

### Dependency Graph

```mermaid
flowchart LR
    subgraph P1["Phase 1: Content Pipeline"]
        I897["#897 P1a Schema, Loader & Fuse Index"] --> I898["#898 P1b Route Context & Integrity Tests"]
    end

    subgraph P2["Phase 2: Help UI & Shell"]
        I902["#902 P2a HelpProvider & HelpDrawer"]
        I899["#899 P2b Public /help Center"]
        I900["#900 P2c NavBar & UserMenu Upgrade"]
        I901["#901 P2d HelpTip & Preferences"]
        I902 --> I900
        I902 --> I901
    end

    subgraph P3["Phase 3: DM Docs & Wiring"]
        I903["#903 P3a DM Workflow Docs"]
        I904["#904 P3b DM Combat & Quick-Ref Docs"]
        I905["#905 P3c Wire DM Inline HelpTips"]
        I903 --> I905
        I904 --> I905
    end

    subgraph P4["Phase 4: Player Docs & Onboarding"]
        I906["#906 P4a Player & Shared Docs"]
        I907["#907 P4b Troubleshooting & FAQ Docs"]
        I908["#908 P4c Onboarding Checklists & Empty States"]
        I906 --> I908
        I907 --> I908
    end

    subgraph P5["Phase 5: Companion UX Fixes (With Phases 1-2)"]
        I909["#909 P5a Nav/Layout & Banner Fixes"]
        I910["#910 P5b Chat Whisper & Dice Mod Fixes"]
        I911["#911 P5c Role Boundaries & Onboarding Links"]
    end

    I898 --> I902
    I898 --> I899
    I898 --> I903
    I898 --> I904
    I898 --> I906
    I898 --> I907
    I909 --> I903
    I909 --> I904
    I909 --> I907
    I910 --> I903
    I910 --> I906
    I910 --> I907
    I911 --> I903
    I911 --> I906
    I911 --> I907
    I911 --> I908
    I901 --> I905
    I901 --> I908
```

### GitHub Project & Issue Tracking (`dougis-org/session-combat`)

- **GitHub Project Board:** [In-App Help Platform & User Documentation (Project #11)](https://github.com/orgs/dougis-org/projects/11) — linked to `dougis-org/session-combat`, with custom `Phase` single-select field populated and all 16 issues initialized to `Status: Todo`.

| Phase | Issue | Title | Depends On |
|---|---|---|---|
| **Epic** | [#896](https://github.com/dougis-org/session-combat/issues/896) | `[Epic] In-App Help Platform & User Documentation` | — |
| **1** | [#897](https://github.com/dougis-org/session-combat/issues/897) | `[Help P1a] Help content schema, typed Markdown loader & Fuse.js search index` | None *(unblocks all)* |
| **1** | [#898](https://github.com/dougis-org/session-combat/issues/898) | `[Help P1b] Route-to-help context resolver & content integrity test suite` | `#897` |
| **2** | [#902](https://github.com/dougis-org/session-combat/issues/902) | `[Help P2a] Global HelpProvider & contextual slide-over HelpDrawer` | `#897`, `#898` |
| **2** | [#899](https://github.com/dougis-org/session-combat/issues/899) | `[Help P2b] Full-page public Help Center (/help & /help/[...slug])` | `#897`, `#898` |
| **2** | [#900](https://github.com/dougis-org/session-combat/issues/900) | `[Help P2c] Upgrade NavBar '?' entry point & UserMenu help/feedback links` | `#902` |
| **2** | [#901](https://github.com/dougis-org/session-combat/issues/901) | `[Help P2d] Inline HelpTip/EmptyStateGuide primitives & help user preferences` | `#897`, `#902` |
| **5** *(w/ P1–P2)* | [#909](https://github.com/dougis-org/session-combat/issues/909) | `[Help P5a] Fix navigation & layout bugs uncovered in flow audit` | None *(run w/ P1–P2)* |
| **5** *(w/ P1–P2)* | [#910](https://github.com/dougis-org/session-combat/issues/910) | `[Help P5b] Fix Campaign Chat Whisper/Optimistic bugs & GlobalDiceFab modifier UX` | None *(run w/ P1–P2)* |
| **5** *(w/ P1–P2)* | [#911](https://github.com/dougis-org/session-combat/issues/911) | `[Help P5c] Tighten DM vs Player role boundaries & fix Player onboarding dead ends` | None *(run w/ P1–P2)* |
| **3** | [#903](https://github.com/dougis-org/session-combat/issues/903) | `[Help P3a] Author DM Workflows: Campaign Setup, Invites, Content Prep & Live Sessions` | `#897`, `#898`, `#909`–`#911` |
| **3** | [#904](https://github.com/dougis-org/session-combat/issues/904) | `[Help P3b] Author DM Combat Mastery Guide & Quick-Reference Cheat Sheets` | `#897`, `#898`, `#909` |
| **3** | [#905](https://github.com/dougis-org/session-combat/issues/905) | `[Help P3c] Wire inline HelpTip triggers across high-friction DM surfaces` | `#901`, `#902`, `#903`, `#904` |
| **4** | [#906](https://github.com/dougis-org/session-combat/issues/906) | `[Help P4a] Author Player & Shared Workflows: Account, Characters, D&D Beyond, Campaigns, Chat & Dice` | `#897`, `#898`, `#909`–`#911` |
| **4** | [#907](https://github.com/dougis-org/session-combat/issues/907) | `[Help P4b] Author Troubleshooting & FAQ Articles for Common Friction Points` | `#897`, `#898`, `#909`–`#911` |
| **4** | [#908](https://github.com/dougis-org/session-combat/issues/908) | `[Help P4c] Role-aware first-run onboarding checklists & guided empty states` | `#901`, `#902`, `#906`, `#907`, `#911` |

---

## 8. Confirmed Architecture & Sequencing Decisions

1. **Markdown Rendering Pipeline (`#897`):** Confirmed build-time `gray-matter` + `unified` (`remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`) for safe static rendering with GFM tables and heading anchors. Heading IDs are generated explicitly with `rehype-slug` (GitHub-style, deterministic, duplicates suffixed `-1`, `-2`) and run **before** `rehype-sanitize`; the sanitize schema is extended to allow only the `id` attribute on `h2`–`h4` and to keep `rehype-sanitize`'s default `user-content-` ID prefix disabled for these headings so `HelpTip` deep links (`#anchor-id`) and the TOC resolve to stable, safe anchors. `rehype-autolink-headings` is not used; the TOC is built from the heading tree.
2. **NavBar `?` Trigger (`#900`):** Confirmed direct 1-click open of the contextual slide-over `HelpDrawer` (with "Send Feedback / Report Bug" pinned in the drawer footer and accessible from `UserMenu`).
3. **Companion UX Fixes Sequencing (`#909`–`#911`):** Confirmed executing all Phase 5 UX/navigation/chat/role fixes alongside Phases 1–2 so Phase 3–4 documentation and checklists reflect clean, bug-free workflows from day one.
