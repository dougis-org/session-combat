import * as partyRepo from "@/lib/storage/partyRepo";
import { Party } from "@/lib/types";

/** For responses after a write: a failed lookup must not turn a saved change into an error. */
export async function withLinkedCampaignId(party: Party): Promise<Party> {
  try {
    const [linked] = await partyRepo.withLinkedCampaignIds([party]);
    return linked;
  } catch (error) {
    console.error(`Failed to resolve campaign link for party ${party.id}:`, error);
    return party;
  }
}
