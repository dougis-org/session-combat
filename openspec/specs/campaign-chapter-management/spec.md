# campaign-chapter-management Specification

## Purpose

Defines the collapsible chapter list editor in `CampaignEditor.tsx`, active chapter display on campaign cards, REST API chapter sanitization and persistence, and legacy campaign normalization.

## Requirements

### Requirement: Collapsible Chapter List Editor

The system SHALL provide a collapsible "Chapter List" section in `CampaignEditor.tsx` allowing DMs to dynamically manage chapter lists (add, remove, and edit titles).

#### Scenario: DM adds a new chapter to a campaign
- **Given** the campaign editor is open
- **When** the DM expands the "Chapter List" section and clicks "+ Add Chapter"
- **Then** a new chapter row appears with an empty title input, a generated unique ID, and its order set to the end of the list.

#### Scenario: DM removes a chapter from a campaign
- **Given** the campaign editor has a chapter list with 3 chapters
- **When** the DM clicks "Remove" on the second chapter
- **Then** that chapter row is deleted, the third chapter is shifted up to order index 1, and the total chapter count becomes 2.

### Requirement: Active Chapter Dashboard Display

The campaigns landing page SHALL resolve and display the title of the active chapter for each campaign card.

#### Scenario: Campaign card shows current active chapter title
- **Given** the campaigns landing page loads a campaign with `currentChapterId` pointing to a chapter titled "The Dungeon"
- **When** the card is rendered
- **Then** the card displays "📖 Current Chapter: Ch. 3: The Dungeon".

#### Scenario: Campaign card without active chapter shows standard count only
- **Given** the campaigns landing page loads a campaign with no chapters or no active chapter selected
- **When** the card is rendered
- **Then** it does not display any active chapter text, displaying only the total chapter count.

### Requirement: API Chapters and Active Chapter Integration

The campaigns REST API endpoints SHALL extract, sanitize, and validate the `chapters` and `currentChapterId` payload fields on creation and updates.

#### Scenario: POST campaign successfully persists chapters and current chapter ID
- **Given** an authenticated API request to POST `/api/campaigns` with a valid JSON payload containing a chapters array and `currentChapterId`
- **When** the server processes the request
- **Then** the campaign is created in the database and returned with the exact validated chapters and `currentChapterId`.

#### Scenario: PATCH campaign successfully updates chapters and current chapter ID
- **Given** a campaign exists in the database
- **When** an authenticated API request is sent to PATCH `/api/campaigns/[id]` containing new chapters and an updated `currentChapterId`
- **Then** the updated campaign is returned and persisted with the new details.

### Requirement: Reliability

Legacy campaign documents lacking `chapters` or `currentChapterId` fields SHALL be normalized safely on load without crashing.

#### Scenario: Legacy campaign recovery
- **Given** a legacy campaign document exists in MongoDB with missing `chapters` or `currentChapterId` fields
- **When** the Campaigns Page load request is processed
- **Then** it is normalized and rendered safely without crashes, displaying zero chapters.
