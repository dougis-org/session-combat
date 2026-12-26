# keyboard-a11y Specification

## Purpose

Defines keyboard-accessible chapter drag-handle sorting and focus visibility in the campaign editor.

## Requirements

### Requirement: Keyboard sorting via drag handle

The system SHALL allow keyboard users to reorder chapters by focusing the drag handle and using Space + arrow keys.

#### Scenario: Keyboard reorder moves chapter up

- **Given** a campaign with chapters ["Arrival", "The Inn", "The Dungeon"] and keyboard focus on the drag handle of "The Inn" (index 1)
- **When** the user presses Space to activate sorting, then presses ArrowUp, then presses Space to drop
- **Then** the chapter list displays ["The Inn", "Arrival", "The Dungeon"] and the `order` values are 0, 1, 2 respectively

#### Scenario: Keyboard reorder moves chapter down

- **Given** focus on the drag handle of "Arrival" (index 0) with chapters in original order
- **When** the user presses Space, then ArrowDown, then Space
- **Then** "Arrival" moves to index 1 and the list reflects the new order

#### Scenario: Keyboard sort cancelled with Escape

- **Given** a user has activated keyboard sorting (Space pressed, item lifted)
- **When** the user presses Escape
- **Then** the chapter returns to its original position (no state change)

### Requirement: Accessibility

The system SHALL keep the chapter drag handle focus ring visible without clipping when a keyboard user tabs to it.

#### Scenario: Handle focus not clipped by container

- **Given** the chapter list container has CSS `overflow` properties
- **When** a keyboard user Tabs to a drag handle
- **Then** the focus ring is fully visible (not clipped), confirming the container allows visible focus
