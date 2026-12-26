# campaign-deletion Specification

## Purpose

Defines cascade deletion behavior for `storage.deleteCampaign`, ensuring dependent campaign-scoped collections are deleted before removing the `Campaign` document so deletion remains retryable after partial failure.

## Requirements

### Requirement: Cascade delete of CampaignMember rows on campaign deletion

The system SHALL delete all `CampaignMember` documents whose `campaignId` matches the deleted campaign's `id`, regardless of which `userId` each membership belongs to, when `storage.deleteCampaign` is called.

#### Scenario: Campaign with multiple members across different users is deleted

- **Given** a campaign has `CampaignMember` documents for two different `userId`s (a DM and a player) with `campaignId` equal to the campaign's `id`
- **When** the DM calls `storage.deleteCampaign` for that campaign
- **Then** both members' `CampaignMember` documents are removed, including the player's, even though the player is not the caller of delete

### Requirement: Cascade delete of SessionLog, CampaignRoll, CampaignCharacterShare, SavedContent, and CampaignMessage rows on campaign deletion

The system SHALL delete all `SessionLog`, `CampaignRoll`, `CampaignCharacterShare`, `SavedContent`, and `CampaignMessage` documents whose `campaignId` matches the deleted campaign's `id` when `storage.deleteCampaign` is called.

#### Scenario: Campaign with session history, rolls, character shares, saved content, and messages is deleted

- **Given** a campaign has at least one `SessionLog`, one `CampaignRoll`, one `CampaignCharacterShare`, one `SavedContent`, and one `CampaignMessage` document referencing its `campaignId`
- **When** `storage.deleteCampaign` is called for that campaign
- **Then** all five documents are removed

#### Scenario: Existing rollback callers are unaffected

- **Given** `storage.deleteCampaign` is invoked as a rollback helper immediately after campaign creation, before any `Party` or `CampaignMember` rows exist yet
- **When** the rollback call executes
- **Then** the cascade deletes find nothing and complete as a no-op, and the campaign document itself is still removed as before

### Requirement: Campaign deletion removes the Campaign document

The system SHALL delete the `Campaign` document only after the cascade deletes of its dependent collections have completed, rather than deleting the `Campaign` document as the sole effect of `storage.deleteCampaign`.

#### Scenario: Campaign document is removed last, after cascade

- **Given** a campaign with dependent rows in one or more of the seven campaign-scoped collections
- **When** `storage.deleteCampaign` is called
- **Then** the cascade `deleteMany` calls are issued before the `campaigns.deleteOne` call, so that if the process fails before reaching the final delete, the `Campaign` document still exists and the operation remains retryable

### Requirement: Reliability of campaign deletion retryability

The system SHALL remain idempotent and retryable after a partial failure during campaign deletion so a subsequent `storage.deleteCampaign` call removes any remaining data and the `Campaign` document without error.

#### Scenario: Retryability after partial failure

- **Given** a hypothetical crash occurs after the cascade `deleteMany` calls complete but before `campaigns.deleteOne` runs
- **When** `storage.deleteCampaign` is invoked again for the same campaign
- **Then** the retry succeeds: the already-empty collections are no-ops and the `Campaign` document is removed, leaving no orphaned data
