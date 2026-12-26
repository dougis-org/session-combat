# campaign-copy Specification

## Purpose

Defines the authenticated `POST /api/campaigns/global/[id]/copy` endpoint for copying global campaign templates into independent user-owned campaigns, including template ID validation, authentication scoping, and independence from template deletion.

## Requirements

### Requirement: POST /api/campaigns/global/[id]/copy — user copies template

The system SHALL expose an authenticated `POST /api/campaigns/global/[id]/copy` endpoint that creates a new user-owned `Campaign` document by copying the specified global template.

#### Scenario: Authenticated user copies a template

- **Given** a global campaign template with the given id exists
- **And** the requester has a valid user session
- **When** `POST /api/campaigns/global/[id]/copy` is called
- **Then** the response is `201` with a new `Campaign` object where:
  - `userId` equals the authenticated user's id
  - `name` equals the template's `name`
  - `moduleName` equals the template's `moduleName`
  - `chapters` is a deep copy of the template's chapters array (new `id`s generated for each chapter)
  - `currentChapterId` is set to the id of the first chapter if chapters are present, otherwise undefined
  - `templateId` equals the source template's `id`
  - `status` is `"planning"`

#### Scenario: Unauthenticated copy attempt is rejected

- **Given** no session is present
- **When** `POST /api/campaigns/global/[id]/copy` is called
- **Then** the response is `401 Unauthorized`

#### Scenario: Copy of non-existent template

- **Given** no template with the given id exists
- **When** `POST /api/campaigns/global/[id]/copy` is called by an authenticated user
- **Then** the response is `404 Not Found`

#### Scenario: User copies same template twice

- **Given** a user has already copied a template once
- **When** `POST /api/campaigns/global/[id]/copy` is called again by the same user
- **Then** a second, independent `Campaign` is created — no uniqueness constraint is enforced
- **And** both campaigns appear in the user's campaign list

#### Scenario: Copied campaign is independent of source template

- **Given** a user has copied a template
- **When** an admin deletes the source template
- **Then** the user's copied campaign is unaffected and remains fully readable

#### Scenario: Template with no chapters is copyable

- **Given** a global template with `chapters: []`
- **When** `POST /api/campaigns/global/[id]/copy` is called by an authenticated user
- **Then** the response is `201` with `chapters: []` and `currentChapterId: undefined`

### Requirement: Template copy validates template id with bounded validator

The system SHALL reject `POST /api/campaigns/global/[id]/copy` requests whose template id is empty or longer than 200 characters before loading any template.

#### Scenario: Over-long template id

- **Given** an authenticated user
- **When** `POST /api/campaigns/global/[id]/copy` is called with an id longer than 200 characters
- **Then** the response is `400` and `loadGlobalCampaignTemplateById` is not called

#### Scenario: Valid id unchanged

- **Given** a valid template id
- **When** the copy route is called
- **Then** behavior matches the existing copy flow (201 or 404)

### Requirement: Security of template copy

The system SHALL require an authenticated user session for `POST /api/campaigns/global/[id]/copy` and SHALL derive the new campaign's `userId` exclusively from the authenticated session.

#### Scenario: Copy requires authenticated session

- **Given** a request with no session
- **When** `POST /api/campaigns/global/[id]/copy` is called
- **Then** the response is `401` — the endpoint must not create a Campaign without a known userId

#### Scenario: User cannot copy into another user's account

- **Given** a valid session for user A
- **When** `POST /api/campaigns/global/[id]/copy` is called
- **Then** the resulting Campaign's `userId` is always derived from the session, never from the request body

### Requirement: Reliability of copied campaign independence

The system SHALL keep copied campaigns readable with all chapters intact even after their source global template is deleted.

#### Scenario: Template deletion does not cascade to copied campaigns

- **Given** a Campaign was created via copy with `templateId` referencing a now-deleted template
- **When** the Campaign is read from storage
- **Then** it is returned successfully with all chapters intact (no FK cascade)
