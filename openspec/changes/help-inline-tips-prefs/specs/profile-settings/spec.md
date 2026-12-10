## ADDED Requirements

### Requirement: Help & Onboarding settings section

The system SHALL render a "Help & Onboarding" section on `/profile` with a "Show inline help hints" checkbox bound to `help.showInlineHints` and a "Reset dismissed tips" button bound to `help.dismissedTips`.

#### Scenario: Toggle inline hints

- **Given** `/profile` with `help.showInlineHints` true
- **When** the user unchecks "Show inline help hints"
- **Then** `setPreference('help.showInlineHints', false)` is called and the checkbox is unchecked

#### Scenario: Reset dismissed tips

- **Given** `help.dismissedTips` is `["a", "b"]`
- **When** the user clicks "Reset dismissed tips"
- **Then** `setPreference('help.dismissedTips', [])` is called and a status message "Dismissed tips reset" is announced

#### Scenario: Reset disabled when nothing dismissed

- **Given** `help.dismissedTips` is `[]`
- **When** `/profile` renders
- **Then** the "Reset dismissed tips" button is disabled
