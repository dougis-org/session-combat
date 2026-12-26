# help-entry-points Specification

## Purpose

Defines the global shell entry points to help and feedback: the NavBar `?` control opens the contextual HelpDrawer and the account menu links to the Help Center and feedback form.

## Requirements

### Requirement: NavBar question mark opens HelpDrawer

The system SHALL, for authenticated users with settled auth state, render a `?` button in `NavBar` with `data-testid="help-button"` and accessible name "Open help" that opens `HelpDrawer` via `openHelp()` on a single click, without opening `FeedbackModal`.

#### Scenario: Question mark opens HelpDrawer

- **Given** an authenticated user with `NavBar` rendered
- **When** the user clicks the `?` button
- **Then** `openHelp` is called once with no arguments and `openFeedback` is not called

#### Scenario: Question mark hidden when not available

- **Given** the user is unauthenticated or auth is loading
- **When** `NavBar` renders
- **Then** no element with `data-testid="help-button"` is present

### Requirement: UserMenu exposes Help Center and Send Feedback

The system SHALL list in `UserMenu`, in order, Profile & Settings, Help Center (link to `/help`), Send Feedback, a separator, and Logout. Send Feedback SHALL call `openFeedback()` and carry `data-testid="feedback-button"`.

#### Scenario: UserMenu lists help entries in order

- **Given** an authenticated user opens the account menu
- **When** the menu items are read
- **Then** they are "Profile & Settings", "Help Center", "Send Feedback", "Logout" in that order

#### Scenario: Help Center link target

- **Given** the account menu is open
- **When** the Help Center item is inspected
- **Then** it is a link with `href` `/help` and `data-testid="help-center-link"`

#### Scenario: Send Feedback opens FeedbackModal from UserMenu

- **Given** the account menu is open
- **When** the user activates Send Feedback
- **Then** `openFeedback` is called once and the menu closes

#### Scenario: Menu is keyboard operable

- **Given** the account trigger has focus
- **When** the user presses Enter, then ArrowDown to Send Feedback, then Enter
- **Then** `openFeedback` is called once

### Requirement: Feedback remains reachable and accessible

The system SHALL keep `FeedbackModal` reachable in at most two clicks from the UserMenu, mounted as a single instance with unchanged dialog semantics. Closing it SHALL return focus to the UserMenu trigger. HelpDrawer footer access is owned by #902.

#### Scenario: FeedbackModal remains a single instance

- **Given** `NavBar` and `UserMenu` are rendered under `HelpProvider`
- **When** the DOM is inspected before and after `openFeedback()`
- **Then** at most one feedback dialog exists and `NavBar` itself renders none

#### Scenario: Feedback focus returns to UserMenu trigger

- **Given** the user opened FeedbackModal via UserMenu > Send Feedback
- **When** the user closes the modal
- **Then** focus is on the `user-menu-trigger` element

#### Scenario: Test ids are stable

- **Given** the NavBar and UserMenu are rendered and the menu is open
- **When** elements are queried by test id
- **Then** `help-button` resolves to the `?` button and `feedback-button` resolves to the Send Feedback item

### Requirement: Help controls restore focus

The system SHALL expose `aria-haspopup="dialog"` on the `?` button and return focus to it when `HelpDrawer` closes, without adding access-control surface (see functional scenario: "Question mark hidden when not available").

#### Scenario: Focus returns to trigger

- **Given** the user opened HelpDrawer from `?`
- **When** the drawer closes
- **Then** focus returns to the `?` button and it exposes `aria-haspopup="dialog"`
