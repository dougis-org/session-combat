# session-management Specification

## Purpose

Defines active-session claim rollback behavior so a failed session log write does not leave a dangling `activeSessionId` on the campaign.

## Requirements

### Requirement: Active Session Claim Rollback

The system SHALL roll back the `activeSessionId` claim on a campaign if the corresponding `SessionLog` document fails to save to the database.

#### Scenario: DB failure during session creation

- **Given** a campaign with no active session and a valid DM request
- **When** the DM attempts to start a session, but the session log save operation fails
- **Then** the `activeSessionId` on the campaign is reverted to `null` and a 500 Server Error is returned.

### Requirement: Active session claim rollback recovery

The system SHALL allow a subsequent session-start request to succeed after a transient database write failure because the prior failed attempt rolled back the `activeSessionId` claim.

#### Scenario: Recovery behavior

- **Given** a transient database write failure during session creation
- **When** the DM attempts to start a session again after the transient failure resolves
- **Then** the request succeeds because the previous failed request correctly rolled back the claim and did not leave a dangling pointer.
