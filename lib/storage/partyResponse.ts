import * as partyRepo from "@/lib/storage/partyRepo";
import { Party } from "@/lib/types";
import { CampaignIdInput } from "@/lib/validation/core";

/** For responses after a write: a failed lookup must not turn a saved change into an error. */
export async function withLinkedCampaignId(party: Party, requested: CampaignIdInput): Promise<Party> {
  try {
    const [linked] = await partyRepo.withLinkedCampaignIds([party]);
    return linked;
  } catch (error) {
    console.error(`Failed to resolve campaign link for party ${party.id}:`, error);
    // The write succeeded, so a requested link is already known.
    if (requested.kind !== "set") return party;
    const { campaignId: _stale, ...rest } = party;
    return requested.value ? { ...rest, campaignId: requested.value } : rest;
  }
}
