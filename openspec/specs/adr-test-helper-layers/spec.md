# adr-test-helper-layers Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: ADR document

The system SHALL include this ADR at `openspec/specs/adr-test-helper-layers.md` (or equivalent project-level specs location) so future contributors can understand the test helper layering decision.

#### Scenario: ADR is discoverable

- **Given** a contributor is adding a new import source (e.g., Roll20)
- **When** they search for guidance on where to put test helpers
- **Then** this ADR is findable via `openspec/specs/` and explains the three-layer structure
