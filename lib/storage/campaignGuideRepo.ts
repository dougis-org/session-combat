import { getDatabase } from "@/lib/db";
import { runStorageOp } from "@/lib/storage/runOp";
import { normalizeStoredEntityId } from "@/lib/storage/helpers";
import { validateGuideChapters } from "@/lib/utils/campaignGuide";
import type { CampaignGuide } from "@/lib/types";

export async function loadCampaignGuide(
  campaignId: string,
): Promise<CampaignGuide | null> {
  return runStorageOp(
    {
      name: "loadCampaignGuide",
      collection: "campaignGuides",
      isEmpty: (res) => res === null,
    },
    async () => {
      const db = await getDatabase();
      const guide = await db
        .collection<CampaignGuide>("campaignGuides")
        .findOne({ campaignId });
      return guide ? normalizeStoredEntityId(guide) : null;
    },
  );
}

export async function saveCampaignGuide(guide: CampaignGuide): Promise<void> {
  validateGuideChapters(guide.chapters);
  return runStorageOp(
    { name: "saveCampaignGuide", collection: "campaignGuides" },
    async () => {
      const db = await getDatabase();
      const { _id, ...guideData } = guide;
      await db
        .collection<CampaignGuide>("campaignGuides")
        .updateOne(
          { campaignId: guide.campaignId },
          { $set: guideData },
          { upsert: true },
        );
    },
  );
}
