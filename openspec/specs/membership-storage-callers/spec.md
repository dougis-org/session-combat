# membership-storage-callers Specification

## Purpose

Defines the direct `membershipRepo` import rule for membership-domain storage callers across routes, utilities, and sibling repositories so production code does not route membership operations through the `storage` facade.

## Requirements

### Requirement: Callers use membershipRepo for membership operations

The system SHALL route every call to a membership-domain operation (`addMember`, `updateMemberStatus`, `listMembersForCampaign`, `getMember`, `listInvitationsForUser`, `getUserById`, `getUsersByIds`) in production caller files through a direct `membershipRepo` import (`@/lib/storage/membershipRepo`, or `./membershipRepo` within `lib/storage/`) rather than through the `storage` facade.

#### Scenario: Checking campaign access calls membershipRepo directly

- **Given** `lib/utils/campaign.ts`'s `assertCampaignAccess` needs to verify a user's membership in a campaign
- **When** it looks up the user's membership
- **Then** it calls `getMember(...)` imported from `@/lib/storage/membershipRepo`, not `storage.getMember(...)`

#### Scenario: Internal repo-to-repo call uses sibling import

- **Given** `lib/storage/partyRepo.ts` needs to verify a sharing user's campaign membership before building a shared-character entry
- **When** it checks membership
- **Then** it calls `getMember(...)` imported from `./membershipRepo`, not `storage.getMember(...)`

#### Scenario: Duplicate-member error handling is preserved

- **Given** `app/api/campaigns/[id]/members/route.ts`'s POST handler calls `addMember` and catches `error instanceof DuplicateMemberError` to return a 409
- **When** a duplicate membership insert occurs
- **Then** the handler calls `addMember(...)` imported from `@/lib/storage/membershipRepo` and still returns `409` on `DuplicateMemberError`

### Requirement: Reliability

The system SHALL preserve membership operation behavior and SHALL NOT contain production calls to `storage.<membershipMethod>(` outside `lib/storage.ts` and tests.

#### Scenario: Membership behavior is preserved across callers

- **Given** the membership, campaign-access, party, character-share, roll, and messages test suites run against `membershipRepo` callers
- **When** callers execute membership operations directly against `membershipRepo`
- **Then** expected return values, call counts, and error conditions match the facade behavior

#### Scenario: Repo-wide grep confirms no facade membership calls remain

- **Given** the production codebase under `app/` and `lib/` (excluding `lib/storage.ts`, `tests/**`, and `.verity/.snapshot/**`)
- **When** searching for `storage\.(addMember|updateMemberStatus|listMembersForCampaign|getMember|listInvitationsForUser|getUserById|getUsersByIds)\(`
- **Then** zero matches remain
