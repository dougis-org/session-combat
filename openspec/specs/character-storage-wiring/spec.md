# character-storage-wiring Specification

## Purpose

Defines direct persistence wiring from character-related API routes to `lib/storage/characterRepo.ts` rather than the `storage` facade.

## Requirements

### Requirement: Character API routes call characterRepo directly for character persistence

The system SHALL route all character-domain reads and writes (`loadCharacters`, `loadCharacterById`, `saveCharacter`, `deleteCharacter`) in the character and campaign-character API routes through `lib/storage/characterRepo.ts`'s named exports instead of the `storage` facade.

#### Scenario: Pure character routes import characterRepo directly

- **Given** `app/api/characters/route.ts`, `app/api/characters/[id]/route.ts`, and `app/api/characters/import/route.ts` need to load, save, or delete a user's characters
- **When** a route handler executes
- **Then** it calls the named persistence functions imported from `@/lib/storage/characterRepo`, and does not import `storage` from `@/lib/storage`

#### Scenario: Campaign character routes import characterRepo directly

- **Given** `app/api/campaigns/[id]/characters/[cid]/route.ts`, `app/api/campaigns/[id]/characters/route.ts`, and `app/api/campaigns/[id]/members/[userId]/parties/[partyId]/route.ts` need character lookups alongside other domain repositories
- **When** a route handler executes
- **Then** `loadCharacterById` or `loadCharacters` is called via the named import from `@/lib/storage/characterRepo` rather than `@/lib/storage`
