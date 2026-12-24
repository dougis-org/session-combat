import { getDatabase } from "../db";
import { Campaign, Party } from "../types";

// Campaign creation saves the party id before the party itself.
const CREATION_GRACE_MS = 5 * 60 * 1000;

// Run while no one is editing campaigns: a campaign edit in flight saves the
// whole document and can drop a link added here.

export async function backfillDefaultParties(): Promise<{
  backfilled: number;
  skipped: number;
  failed: number;
}> {
  const db = await getDatabase();
  const campaigns = db.collection<Campaign>("campaigns");
  const parties = db.collection<Party>("parties");

  console.log("Finding campaigns with no associated party...");

  const totalCampaigns = await campaigns.countDocuments();

  const candidates = await campaigns
    .aggregate<Campaign>([
      {
        $lookup: {
          from: "parties",
          let: { campaignId: "$id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$campaignId", "$$campaignId"] } } },
            { $limit: 1 },
            { $project: { _id: 1 } },
          ],
          as: "legacyParties",
        },
      },
      {
        $lookup: {
          from: "parties",
          localField: "partyIds",
          foreignField: "id",
          as: "liveParties",
        },
      },
      // campaigns.partyIds is authoritative once it exists; the party's
      // campaignId only counts for campaigns that predate it.
      {
        $match: {
          createdAt: { $not: { $gt: new Date(Date.now() - CREATION_GRACE_MS) } },
          $or: [
            { partyIds: { $exists: true }, liveParties: { $size: 0 } },
            { partyIds: { $exists: false }, legacyParties: { $size: 0 } },
          ],
        },
      },
      { $project: { legacyParties: 0, liveParties: 0 } },
    ])
    .toArray();

  console.log(`Found ${candidates.length} campaign(s) missing a party.`);

  const now = new Date();
  let backfilled = 0;
  let failed = 0;
  const skipped = totalCampaigns - candidates.length;

  for (const campaign of candidates) {
    const party: Party = {
      id: crypto.randomUUID(),
      userId: campaign.userId,
      name: "Main Party",
      description: "",
      members: [],
      createdAt: now,
      updatedAt: now,
    };

    try {
      await parties.insertOne(party as Party & { _id?: unknown });
      try {
        // Matches only if partyIds is unchanged (or still absent) since it was
        // read, so a concurrent run, link or migration cannot add a second party.
        const linked = await campaigns.updateOne(
          { id: campaign.id, partyIds: campaign.partyIds ?? { $exists: false } },
          { $addToSet: { partyIds: party.id } }
        );
        if (linked.matchedCount === 0) {
          throw new Error("campaign changed or was deleted during backfill");
        }
      } catch (linkError) {
        // The write may have applied despite the error, so unlink before deleting.
        await campaigns
          .updateOne({ id: campaign.id }, { $pull: { partyIds: party.id } })
          .then(() => parties.deleteOne({ id: party.id }))
          .catch((cleanupError) => {
            console.error(`  Orphaned party ${party.id}; delete it manually`, cleanupError);
          });
        throw linkError;
      }
      console.log(`  Backfilled: ${campaign.name} (${campaign.id})`);
      backfilled++;
    } catch (error) {
      console.error(`  Failed: ${campaign.name} (${campaign.id})`, error);
      failed++;
    }
  }

  console.log(
    `\nDone. Backfilled: ${backfilled}, Skipped: ${skipped}, Failed: ${failed}`
  );

  return { backfilled, skipped, failed };
}

if (require.main === module) {
  backfillDefaultParties()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      console.error("Backfill failed:", error);
      process.exit(1);
    });
}
