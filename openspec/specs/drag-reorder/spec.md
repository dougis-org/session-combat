# drag-reorder Specification

## Purpose

Support pointer and touch drag-and-drop reordering of campaign chapters with GPU-composited animations and clean cancellation behavior.

## Requirements

### Requirement: Mouse/pointer drag reorders chapters

The system SHALL reorder chapters when a user drags a chapter row's handle to a new position using a pointer (mouse or stylus).

#### Scenario: Drag chapter to a later position

- **Given** a campaign with chapters ["Arrival", "The Inn", "The Dungeon"] in the editor
- **When** the user drags the handle of "Arrival" (index 0) onto "The Dungeon" (index 2)
- **Then** the chapter list displays ["The Inn", "The Dungeon", "Arrival"] and the `order` values are 0, 1, 2 respectively

#### Scenario: Drag chapter to an earlier position

- **Given** a campaign with chapters ["Arrival", "The Inn", "The Dungeon"] in the editor
- **When** the user drags the handle of "The Dungeon" (index 2) onto "Arrival" (index 0)
- **Then** the chapter list displays ["The Dungeon", "Arrival", "The Inn"] and the `order` values are 0, 1, 2 respectively

#### Scenario: Drag cancelled with Escape

- **Given** a user has started dragging a chapter row
- **When** the user presses Escape before releasing
- **Then** the chapter list returns to its original order (no state change)

#### Scenario: Drag to same position is a no-op

- **Given** a user picks up a chapter row
- **When** the user drops it on its original position
- **Then** the chapter list order is unchanged

### Requirement: Touch drag reorders chapters (tablet)

The system SHALL reorder chapters when a user drag-and-drops a chapter row's handle using a touch gesture on a tablet.

#### Scenario: Touch drag reorder

- **Given** a campaign with multiple chapters on a touch-enabled device
- **When** the user touch-drags a chapter handle to a new row position
- **Then** the chapter list reflects the new order after the touch gesture completes

### Requirement: Drag animation performance

The system SHALL animate sibling chapter rows during drag operations using only CSS `transform` so repaints remain GPU-composited.

#### Scenario: Animation does not cause layout thrash

- **Given** a chapter list with up to 20 chapters
- **When** the user drags a chapter row
- **Then** sibling rows animate their position using only CSS `transform` (no top/left/margin changes), keeping repaints GPU-composited
