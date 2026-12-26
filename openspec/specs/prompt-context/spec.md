# prompt-context Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: Session context in CampaignContext

The system SHALL include `recentSessions?: SessionLog[]` as an optional field on `CampaignContext`, populated with up to 3 recent session logs for the campaign.

### Requirement: `fetchCampaignContext` fetches four endpoints in parallel

The system SHALL fetch `GET /api/campaigns/[id]/sessions?limit=3` in the same `Promise.all` as the campaign, parties, and characters fetches.

### Requirement: Recent sessions block in generated prompts

The system SHALL append a "Recent sessions:" block to the system prompt produced by `buildSystemPrompt()` when `recentSessions` is non-empty.

### Requirement: Prompt Builder loading label reflects sessions fetch

The system SHALL display `"Loading campaign and session history..."` as the loading label while `useCampaignContext` is resolving.
