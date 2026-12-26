# drag-handle Specification

## Purpose

Render an accessible, save-aware drag handle on each chapter row in the campaign editor for initiating chapter reordering.

## Requirements

### Requirement: Drag handle on each chapter row

The system SHALL render a visible drag handle (⠿ grip icon) as the leftmost element of each chapter row in the campaign editor.

#### Scenario: Handle visible for each chapter

- **Given** a campaign with one or more chapters in the editor
- **When** the chapters accordion is expanded
- **Then** each chapter row has a drag handle element with `data-testid="drag-handle-{index}"` visible on its left side

#### Scenario: Handle disabled during save

- **Given** the campaign editor is saving
- **When** the save operation is in progress
- **Then** all drag handles are non-interactive (pointer-events-none, non-focusable via `tabindex="-1"`, or `aria-disabled`) so dragging cannot be initiated by pointer or keyboard input

### Requirement: Drag handle accessibility

The system SHALL provide accessible role, roledescription, and label attributes on each chapter drag handle so assistive technologies announce it as a draggable control.

#### Scenario: Handle has accessible role and label

- **Given** a chapter row with a drag handle
- **When** a screen reader focuses the handle
- **Then** the handle announces as a sortable/draggable control (role and aria-roledescription provided by @dnd-kit `{...attributes}`)
