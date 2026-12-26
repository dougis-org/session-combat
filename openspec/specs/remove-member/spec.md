# remove-member Specification

## Purpose

Define how a campaign's DM removes an active or invited member through the API and the campaign home page, who may do it, and that the membership record is kept.

## Requirements

### Requirement: DM can remove an active or invited member (soft-delete)

The system SHALL expose `DELETE /api/campaigns/[id]/members/[userId]` which sets the target member's status to `"removed"`, and SHALL render a Remove button for each eligible member row on the campaign home page.

#### Scenario: DM removes an active member

- **Given** the current user is the DM and a player with `status: "active"` exists in the campaign
- **When** the DM calls `DELETE /api/campaigns/[id]/members/[userId]`
- **Then** the response is `200`, the member's `status` in the database is `"removed"`, and the UI refreshes the member list

#### Scenario: DM removes an invited member

- **Given** a member with `status: "invited"` in the campaign
- **When** the DM calls `DELETE /api/campaigns/[id]/members/[userId]`
- **Then** the response is `200` and the member's status becomes `"removed"`

#### Scenario: Non-DM cannot remove a member

- **Given** the current user has `role: "player"`
- **When** they call `DELETE /api/campaigns/[id]/members/[userId]`
- **Then** the response is `403 Forbidden` and the target member's status is unchanged

#### Scenario: DM cannot remove themselves

- **Given** the DM attempts to remove their own `userId`
- **When** `DELETE /api/campaigns/[id]/members/[ownUserId]` is called
- **Then** the response is `400 Bad Request`; the UI does not show a Remove button on the DM's own row

#### Scenario: Attempting to remove a non-existent or already-removed member

- **Given** the target `userId` does not exist in the campaign, or has `status: "removed"` or `"declined"`
- **When** `DELETE /api/campaigns/[id]/members/[userId]` is called
- **Then** the response is `404 Not Found`

#### Scenario: UI hides Remove button on DM's own row

- **Given** the campaign home page is rendered and the current user is the DM
- **When** the member list is displayed
- **Then** the DM's own row has no Remove button; all other active/invited member rows do

### Requirement: Member removal keeps the membership record

The system SHALL remove a member by changing the status of the `CampaignMember` document and SHALL NOT delete the document.

#### Scenario: Soft-delete does not destroy data

- **Given** a member is removed via DELETE
- **When** the database is inspected
- **Then** the `CampaignMember` document still exists with `status: "removed"`; no document was deleted
