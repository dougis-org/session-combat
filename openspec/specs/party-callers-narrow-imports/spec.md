# party-callers-narrow-imports Specification

## Purpose

Defines direct imports of `lib/storage/partyRepo` for party-domain operations in party and campaign API routes and the relocation of campaign-party linking functions into `partyRepo`.

## Requirements

### Requirement: Callers use partyRepo for party operations

The system SHALL route party-domain storage calls in party and campaign API route handlers through a direct `partyRepo` import (`import * as partyRepo from '@/lib/storage/partyRepo'`) rather than through the `storage` facade.

#### Scenario: Creating a party calls partyRepo directly

- **Given** a POST request to `app/api/parties/route.ts` with a valid party payload
- **When** the route handler persists the new party
- **Then** it calls `partyRepo.saveParty(...)`, not `storage.saveParty(...)`

#### Scenario: Call site inside a map/Promise.all callback uses partyRepo

- **Given** `app/api/parties/[id]/route.ts`'s PUT handler validates each incoming character ID against campaign membership inside a `Promise.all(charsToCheck.map(...))` block
- **When** the validation runs
- **Then** the callback calls `partyRepo.canAddToCampaignParty(...)`, not `storage.canAddToCampaignParty(...)`, while preserving the map/Promise.all control flow

### Requirement: Campaign-party linking functions relocated to partyRepo

The system SHALL define `addPartyToCampaign`, `removePartyFromCampaign`, and `removePartyFromAllCampaigns` as named exports of `lib/storage/partyRepo.ts`, and `lib/storage.ts` SHALL delegate to those exports.

#### Scenario: Relocated function handles legacy migration on campaigns without partyIds

- **Given** `partyRepo.addPartyToCampaign(campaignId, partyId, callerId)` is called with a campaign that has no `partyIds` field set yet (legacy document)
- **When** the function executes
- **Then** it reads legacy parties from the `parties` collection and persists the migrated `partyIds` array on the campaign document

#### Scenario: storage.ts continues to expose the same public methods

- **Given** external code (or an existing test) calls `storage.addPartyToCampaign(campaignId, partyId, callerId)` directly
- **When** the call executes
- **Then** `lib/storage.ts`'s `addPartyToCampaign` method delegates to `partyRepo.addPartyToCampaign(campaignId, partyId, callerId)`
