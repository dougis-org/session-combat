# player-shared-inline-help Specification

## Purpose
Upgrades high-friction empty states with `EmptyStateGuide` across `/characters`, `/parties`, `/invitations`, and `PartyMembershipPanel`, and wires inline `HelpTip` popovers and setting guidance across Player and Shared surfaces.

## Requirements

### Requirement: High-friction empty states use EmptyStateGuide

The system SHALL upgrade the empty states on `/characters`, `/parties`, `/invitations`, and `PartyMembershipPanel` to use `EmptyStateGuide`, pairing each surface's primary action CTA with a contextual "How this works" drawer trigger pointing to the relevant help topic.

#### Scenario: Characters empty state guides manual vs D&D Beyond

- **Given** an authenticated user on `/characters` with zero characters and `help.showInlineHints` enabled
- **When** `/characters` finishes loading
- **Then** `EmptyStateGuide` explains manual creation vs D&D Beyond import, renders primary creation/import CTAs, and its "How this works" trigger opens `HelpDrawer` to `player/characters-and-dndbeyond`

#### Scenario: Parties empty state explains Combat Setup and campaigns

- **Given** an authenticated user on `/parties` with zero parties and `help.showInlineHints` enabled
- **When** `/parties` finishes loading
- **Then** `EmptyStateGuide` explains how parties filter Combat Setup and link to campaigns, renders the "Add New Party" CTA, and its "How this works" trigger opens `HelpDrawer` to `dm/campaigns-and-parties`

#### Scenario: Invitations empty state explains invites and next step

- **Given** an authenticated user on `/invitations` with zero pending invitations and `help.showInlineHints` enabled
- **When** `/invitations` finishes loading
- **Then** `EmptyStateGuide` explains how campaign invites work and the post-accept character assignment step, renders a link CTA to `/campaigns`, and its "How this works" trigger opens `HelpDrawer` to `player/joining-campaigns-and-parties`

#### Scenario: PartyMembershipPanel empty state links to characters

- **Given** `PartyMembershipPanel` receives `characters=[]` and `charactersUnavailable=false` with `help.showInlineHints` enabled
- **When** `PartyMembershipPanel` renders
- **Then** `EmptyStateGuide` renders a direct link to `/characters` ("Create or Import Character") and its "How this works" trigger opens `HelpDrawer` to `player/joining-campaigns-and-parties` at the anchor declared by #906 for assigning characters to a party (provisionally `assign-party`)

#### Scenario: PartyMembershipPanel preserves error state when characters fail to load

- **Given** `PartyMembershipPanel` receives `characters=[]` and `charactersUnavailable=true`
- **When** `PartyMembershipPanel` renders
- **Then** the error message "Could not load your characters." is shown and the empty-state creation CTA is omitted

### Requirement: Inline HelpTip popovers wire into Player and Shared surfaces

The system SHALL wire typed `HelpTip` triggers into D&D Beyond Import (`/characters`), D&D Beyond Re-Sync (`/characters/[id]`), `PartyMembershipPanel`, `GlobalDiceFab`, `CampaignChat` composer, and `/profile` settings using frontmatter anchors from `#906` and `#907`.

#### Scenario: D&D Beyond import and re-sync HelpTip

- **Given** `help.showInlineHints` is true
- **When** a user views the D&D Beyond import panel on `/characters` or the "Sync from D&D Beyond" action on `/characters/[id]`
- **Then** a `HelpTip` trigger is rendered adjacent to each control referencing `player/characters-and-dndbeyond` and opens a popover with frontmatter copy and a "Read more" drawer link

#### Scenario: PartyMembershipPanel opt-in HelpTip

- **Given** `PartyMembershipPanel` renders with `help.showInlineHints` enabled
- **When** the user activates the `HelpTip` beside "Assign Your Characters to This Party"
- **Then** the popover explains character opt-in from `player/joining-campaigns-and-parties#assign-party` and "Read more" opens `HelpDrawer` to that anchor

#### Scenario: GlobalDiceFab HelpTip without blocking rolls

- **Given** `GlobalDiceFab` dialog is open with `help.showInlineHints` enabled
- **When** the user activates the `HelpTip` in the dice dialog header
- **Then** the popover shows pool, modifier, `d%`, and active-session chat gate guidance from `shared/campaign-chat-and-dice` at the anchor declared by #906 (provisionally `dice-fab`), and clicking inside the popover does not prematurely close the dice dialog

#### Scenario: CampaignChat composer visibility HelpTip

- **Given** `CampaignChat` is expanded with `help.showInlineHints` enabled
- **When** the user activates the `HelpTip` beside the visibility selector in `ChatComposer` and then presses Escape
- **Then** the popover explains Group, DM-only, and `@mention` Whisper modes from `shared/campaign-chat-and-dice#visibility`, and pressing Escape closes the popover without collapsing the chat drawer

#### Scenario: Profile settings descriptions and HelpTip

- **Given** an authenticated user on `/profile` with `help.showInlineHints` enabled
- **When** `/profile` renders
- **Then** Dice, Chat, Combat, and Help & Onboarding sections display concise setting descriptions and `HelpTip` triggers referencing `shared/account-and-preferences`

### Requirement: Inline triggers do not obscure live session controls

The system SHALL position all wired `HelpTip` triggers inline within existing headers or control rows so that live session controls (`GlobalDiceFab` dice/roll buttons, `CampaignChat` composer/send, and `PartyMembershipPanel` checkboxes) remain unobstructed and usable when hints are enabled or disabled.

#### Scenario: Inline triggers do not obscure live controls

- **Given** `help.showInlineHints` is toggled between `true` and `false`
- **When** `GlobalDiceFab`, `CampaignChat`, and `PartyMembershipPanel` render
- **Then** all primary controls remain enabled, interactive, and reachable by keyboard in both states

### Requirement: Wired help topics and anchors pass compile-time integrity

The system SHALL pass only valid `HelpTopicId` and `HelpAnchorId<T>` values from `lib/help/topics.ts` to every `HelpTip` and `EmptyStateGuide` wired across Player and Shared surfaces.

#### Scenario: Typecheck enforces valid topic and anchor IDs

- **Given** all wired `HelpTip` and `EmptyStateGuide` usages across Player and Shared surfaces
- **When** `npm run typecheck` runs
- **Then** typecheck passes with zero invalid topic or anchor errors
