## Purpose

Defines reusable inline help components (HelpTip, InlineHelpLink, EmptyStateGuide) that surface terse, frontmatter-sourced guidance and deep links into the Help drawer without interrupting the live table.

## ADDED Requirements

### Requirement: HelpTip shows frontmatter copy for a typed topic

The system SHALL provide `HelpTip`, which takes a compile-time checked `topicId` and optional `anchor` from the help registry and renders a popover whose body is that anchor's `tip` text, or the article `summary` when no anchor is given.

#### Scenario: Tip shows frontmatter copy

- **Given** a registry article with anchor `hp` whose `tip` is "Enter applies damage."
- **When** `<HelpTip topicId="..." anchor="hp" />` is opened
- **Then** the popover body text equals "Enter applies damage."

#### Scenario: Unknown topic fails type check

- **Given** a `HelpTip` usage with a `topicId` or `anchor` absent from the registry types
- **When** `npm run typecheck` runs
- **Then** it reports a type error on that usage

### Requirement: HelpTip is keyboard accessible

The system SHALL render the HelpTip trigger as a focusable button that opens on Enter or Space, closes on Escape returning focus to the trigger, and is reachable in tab order.

#### Scenario: Keyboard opens and closes tip

- **Given** a rendered `HelpTip` and focus moved to its trigger with Tab
- **When** the user presses Enter, then Escape
- **Then** the popover opens, then closes, and focus is on the trigger

### Requirement: Read more opens the Help drawer at the anchor

The system SHALL show a "Read more" action in the HelpTip popover that opens the Help drawer to the tip's article and anchor via the `HelpProvider` open action and closes the popover.

#### Scenario: Read more opens drawer at anchor

- **Given** an open `HelpTip` for topic `T` and anchor `A`
- **When** the user activates "Read more"
- **Then** the open-help action is called once with `T` and `A` and the popover closes

### Requirement: Inline hints preference gates hint surfaces

The system SHALL render nothing for `HelpTip` and omit the EmptyStateGuide "How this works" trigger when `help.showInlineHints` is false, while still rendering `InlineHelpLink` and the empty-state message and CTA.

#### Scenario: Hints off hides tip

- **Given** `help.showInlineHints` is false
- **When** a `HelpTip` renders
- **Then** no trigger button is in the DOM

#### Scenario: Empty state keeps CTA when hints off

- **Given** `help.showInlineHints` is false
- **When** an `EmptyStateGuide` renders with a CTA
- **Then** the title, body and CTA are present and no "How this works" trigger is present

### Requirement: EmptyStateGuide pairs a CTA with a drawer trigger

The system SHALL provide `EmptyStateGuide` that renders a title, body, a primary action CTA, and, when hints are enabled, a "How this works" trigger opening the Help drawer to a typed topic.

#### Scenario: Empty state with hints on

- **Given** `help.showInlineHints` is true
- **When** an `EmptyStateGuide` renders and "How this works" is activated
- **Then** the CTA is shown and the open-help action is called with the configured topic

### Requirement: InlineHelpLink opens a typed topic

The system SHALL provide `InlineHelpLink`, a text link-styled button that opens the Help drawer to a compile-time checked topic and optional anchor.

#### Scenario: Link opens drawer

- **Given** an `InlineHelpLink` with topic `T`
- **When** the user activates it
- **Then** the open-help action is called with `T`

### Requirement: Dismissed tips are tracked with bounded eviction

The system SHALL expose `useHelpHints().dismissTip(id)` that appends a valid, not-yet-dismissed id to `help.dismissedTips`, and at 50 entries drops the oldest entry first.

#### Scenario: Dismiss at cap evicts oldest

- **Given** `help.dismissedTips` holds 50 ids
- **When** `dismissTip("new-id")` is called
- **Then** the list has 50 entries, ends with "new-id" and no longer contains the former first id

#### Scenario: Duplicate dismissal is ignored

- **Given** "tip-a" is already dismissed
- **When** `dismissTip("tip-a")` is called
- **Then** the list is unchanged and no preference write occurs

### Requirement: Tip copy resolves without network access

The system SHALL resolve tip copy from the build-time registry without any network request when a HelpTip opens.

#### Scenario: No fetch on open

- **Given** `fetch` is mocked and a rendered `HelpTip`
- **When** the popover opens
- **Then** `fetch` is not called
