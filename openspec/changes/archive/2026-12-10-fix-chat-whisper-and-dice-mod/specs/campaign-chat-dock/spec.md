## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: Escape closes topmost popover first

The system SHALL close only the open `MentionDropdown` when Escape is pressed while it is open, leaving the dock expanded. With no popover open, Escape SHALL collapse the dock as before.

#### Scenario: Escape with dropdown open

- **Given** the dock is expanded and the mention dropdown is open
- **When** the user presses Escape in the composer
- **Then** the dropdown closes and the `role="complementary"` dock remains

#### Scenario: Second Escape collapses dock

- **Given** the dropdown was just closed by Escape
- **When** the user presses Escape again
- **Then** the dock collapses

## Traceability

- Escape scoping -> Escape closes topmost popover first (Decision 4) -> Task 4
