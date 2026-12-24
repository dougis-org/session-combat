/** Read-only operator report of parties and campaigns that may have lost their link. */
import { MongoClient } from "mongodb";
import type { Campaign, Party } from "../types";
import { applyDnsServers, CliIo, defaultIo, printTarget, requireMongoEnv, runMain } from "./cliCommon";

type Candidates = { parties: Party[]; campaigns: Campaign[] };

function findCandidates(parties: Party[], campaigns: Campaign[]): Map<string, Candidates> {
  const referenced = new Set(campaigns.flatMap((c) => c.partyIds ?? []));
  const unmigrated = new Set(campaigns.filter((c) => c.partyIds === undefined).map((c) => c.id));
  const linked = parties.filter(
    (p) => referenced.has(p.id) || (p.campaignId !== undefined && unmigrated.has(p.campaignId))
  );
  const linkedIds = new Set(linked.map((p) => p.id));
  const legacyCampaignIds = new Set(linked.map((p) => p.campaignId));

  const byUser = new Map<string, Candidates>();
  const forUser = (userId: string) => {
    const entry = byUser.get(userId) ?? { parties: [], campaigns: [] };
    byUser.set(userId, entry);
    return entry;
  };
  for (const party of parties) {
    if (!linkedIds.has(party.id)) forUser(party.userId).parties.push(party);
  }
  for (const campaign of campaigns) {
    const hasParty = campaign.partyIds
      ? campaign.partyIds.some((id) => linkedIds.has(id))
      : legacyCampaignIds.has(campaign.id);
    if (!hasParty) forUser(campaign.userId).campaigns.push(campaign);
  }
  return byUser;
}

export async function runReportCli(
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo
): Promise<number> {
  const { uri, db: dbName } = requireMongoEnv(env);
  applyDnsServers(env);
  printTarget(io, uri, dbName);

  // A plain client: lib/db creates indexes on connect, and this report must not write.
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    const byUser = findCandidates(
      await db.collection<Party>("parties").find().toArray(),
      await db.collection<Campaign>("campaigns").find().toArray()
    );
    for (const [userId, { parties, campaigns }] of byUser) {
      io.out(`User ${userId} (candidates; a party may have been unlinked on purpose)`);
      parties.forEach((p) => io.out(`  party: ${JSON.stringify(p.name)} (${p.id})`));
      campaigns.forEach((c) => io.out(`  campaign: ${JSON.stringify(c.name)} (${c.id})`));
    }
    io.out(`Summary: users=${byUser.size}. No data was modified.`);
    return 0;
  } finally {
    await client.close();
  }
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runReportCli()).then((code) => process.exit(code));
}
