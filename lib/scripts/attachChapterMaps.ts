import path from "node:path";
import { promises as fs } from "node:fs";
import { getDatabase } from "../db";
import { loadCampaignGuide, saveGuideChapter } from "../storage/campaignGuideRepo";
import type { Campaign, ChapterSection } from "../types";
import {
  UsageError,
  applyDnsServers,
  defaultIo,
  printTarget,
  requireMongoEnv,
  runMain,
  type CliIo,
} from "./cliCommon";

const USAGE = `Usage: npm run attach:maps -- <campaignId> <public/maps/local/...> [--apply]`;
const MAP_FILE_RE = /^(?:ch)?0?(\d+)[-_ ](?:(\d+)[-_ ])?(.+)\.(png|jpe?g|webp)$/i;

export async function runAttachCli(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo,
): Promise<number> {
  const apply = argv.includes("--apply");
  const positional = argv.filter((a) => !a.startsWith("-"));
  if (argv.includes("--help") || argv.includes("-h")) {
    io.out(USAGE);
    return 0;
  }
  if (positional.length !== 2) {
    io.err(`Expected <campaignId> and <mapsDir>\n${USAGE}`);
    return 1;
  }

  const [campaignId, mapsDir] = positional;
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

  const entries = (await fs.readdir(resolvedDir)).sort();
  const urlPrefix = `/${relFromPublic.split(path.sep).join("/")}`;
  const mapsByCh = new Map<number, ChapterSection[]>();
  for (const file of entries) {
    const m = MAP_FILE_RE.exec(file);
    if (!m) continue;
    const chNum = Number.parseInt(m[1], 10);
    const title = `Map: ${m[3].replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim()}`;
    const list = mapsByCh.get(chNum) ?? [];
    list.push({
      id: `local-map-ch${chNum}-${file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      kind: "dm-notes",
      title,
      text: `Local battlemap artifact (${file}). Click the map to open full size.`,
      imageUrl: `${urlPrefix}/${encodeURIComponent(file)}`,
    });
    mapsByCh.set(chNum, list);
  }

  printTarget(io, mongoEnv.uri, mongoEnv.db);
  const db = await getDatabase();
  const allCampaigns = await db
    .collection<Campaign>("campaigns")
    .find({}, { projection: { _id: 0, id: 1, chapters: 1 } })
    .toArray();
  const campaign = allCampaigns.find((c) => c.id === campaignId);
  if (!campaign) {
    io.err(`Campaign not found: ${campaignId}`);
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

  io.out(`Summary: matchedMaps=${attached} mode=${apply ? "apply" : "dry-run"}`);
  return 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runAttachCli(process.argv.slice(2))).then((code) => process.exit(code));
}
