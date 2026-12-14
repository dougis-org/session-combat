import path from "node:path";
import { getDatabase } from "../db";
import { GLOBAL_USER_ID } from "../constants";
import { loadCampaignGuide, saveGuideChapter } from "../storage/campaignGuideRepo";
import type { Campaign, CampaignTemplate } from "../types";
import { scanLocalMapDir } from "../utils/localMaps";
import {
  UsageError,
  applyDnsServers,
  defaultIo,
  printTarget,
  requireMongoEnv,
  runMain,
  type CliIo,
} from "./cliCommon";

const USAGE =
  "Usage: npm run attach:maps -- [--template] campaignOrTemplateId public/maps/local/... [--apply]";

export async function runAttachCli(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo,
): Promise<number> {
  const apply = argv.includes("--apply");
  const isTemplate = argv.includes("--template");
  const positional = argv.filter((a) => !a.startsWith("-"));
  if (argv.includes("--help") || argv.includes("-h")) {
    io.out(USAGE);
    return 0;
  }
  if (positional.length !== 2) {
    io.err("Expected targetId and mapsDir\n" + USAGE);
    return 1;
  }

  const [targetId, mapsDir] = positional;
  let mongoEnv: { uri: string; db: string };
  try {
    mongoEnv = requireMongoEnv(env);
    applyDnsServers(env);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(error.message);
      return 1;
    }
    throw error;
  }

  const publicRoot = path.resolve(process.cwd(), "public");
  const resolvedDir = path.resolve(process.cwd(), mapsDir);
  const relFromPublic = path.relative(publicRoot, resolvedDir);
  if (relFromPublic.startsWith("..") || path.isAbsolute(relFromPublic)) {
    io.err("mapsDir must be inside public/");
    return 1;
  }

  const urlPrefix = `/${relFromPublic.split(path.sep).join("/")}`;
  const mapsByCh = scanLocalMapDir(resolvedDir, urlPrefix);

  printTarget(io, mongoEnv.uri, mongoEnv.db);
  const db = await getDatabase();

  if (isTemplate) {
    const templates = await db
      .collection<CampaignTemplate>("campaignTemplates")
      .find({ userId: GLOBAL_USER_ID })
      .toArray();
    const tpl = templates.find((t) => t.id === targetId);
    if (!tpl) {
      io.err(`Global template not found: ${targetId}`);
      return 1;
    }
    const sorted = [...tpl.chapters].sort((a, b) => a.order - b.order);
    let attached = 0;
    const updatedChapters = sorted.map((ch, i) => {
      const incoming = mapsByCh.get(i + 1);
      if (!incoming) return ch;
      const incomingIds = new Set(incoming.map((s) => s.id));
      const kept = (ch.sections ?? []).filter((s) => !incomingIds.has(s.id));
      attached += incoming.length;
      return { ...ch, sections: [...kept, ...incoming] };
    });
    if (apply) {
      await db
        .collection<CampaignTemplate>("campaignTemplates")
        .updateOne(
          { id: tpl.id, userId: GLOBAL_USER_ID },
          { $set: { chapters: updatedChapters, updatedAt: new Date() } },
        );
    }
    io.out(`Summary: target=template matchedMaps=${attached} mode=${apply ? "apply" : "dry-run"}`);
    return 0;
  }

  const allCampaigns = await db
    .collection<Campaign>("campaigns")
    .find({}, { projection: { _id: 0, id: 1, chapters: 1 } })
    .toArray();
  const campaign = allCampaigns.find((c) => c.id === targetId);
  if (!campaign) {
    io.err(`Campaign not found: ${targetId}`);
    return 1;
  }

  const existingGuide = await loadCampaignGuide(campaign.id);
  const guideMap = new Map((existingGuide?.chapters ?? []).map((c) => [c.chapterId, c.sections]));
  const chapters = [...campaign.chapters].sort((a, b) => a.order - b.order);
  let attached = 0;

  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i];
    const incoming = mapsByCh.get(i + 1);
    if (!incoming) continue;
    const incomingIds = new Set(incoming.map((s) => s.id));
    const kept = (guideMap.get(ch.id) ?? []).filter((s) => !incomingIds.has(s.id));
    attached += incoming.length;
    if (apply) await saveGuideChapter(campaign.id, ch.id, [...kept, ...incoming]);
  }

  io.out(`Summary: target=campaign matchedMaps=${attached} mode=${apply ? "apply" : "dry-run"}`);
  return 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runAttachCli(process.argv.slice(2))).then((code) => process.exit(code));
}
