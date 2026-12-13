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

const USAGE = `Usage: npm run attach:maps -- <campaignId> <public/maps/local/...> [--apply]
       npm run attach:maps -- --help`;

const HELP = `${USAGE}

Scans a directory under public/ for chapter map images named ch<N>-<label>.(png|jpg|jpeg|webp)
and attaches them as dm-notes sections with imageUrl on the matching campaign chapters.
Default is a dry run; pass --apply to write.

Requires MONGODB_URI and MONGODB_DB (no defaults). Optional DNS_SERVERS.`;

const MAP_FILE_RE = /^(?:ch)?0?(\d+)[-_ ](?:(\d+)[-_ ])?(.+)\.(png|jpe?g|webp)$/i;

interface CliArgs {
  campaignId?: string;
  mapsDir?: string;
  apply: boolean;
  help: boolean;
}

export function parseAttachArgs(argv: string[]): CliArgs {
  const args: CliArgs = { apply: false, help: false };
  const positional: string[] = [];
  for (const arg of argv) {
    if (arg === "--apply") args.apply = true;
    else if (arg === "--help" || arg === "-h") args.help = true;
    else if (arg.startsWith("-")) throw new UsageError(`Unknown option: ${arg}`);
    else positional.push(arg);
  }
  if (!args.help && positional.length !== 2) {
    throw new UsageError("Expected <campaignId> and <mapsDir> arguments");
  }
  [args.campaignId, args.mapsDir] = positional;
  return args;
}

const formatMapTitle = (rawLabel: string): string =>
  rawLabel.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim();

function collectMapsByChapter(entries: string[], urlPrefix: string) {
  const byChapter = new Map<number, Array<{ file: string; title: string; imageUrl: string }>>();
  entries.forEach((file) => {
    const match = MAP_FILE_RE.exec(file);
    if (!match) return;
    const chNum = Number.parseInt(match[1], 10);
    const list = byChapter.get(chNum) ?? [];
    list.push({
      file,
      title: `Map: ${formatMapTitle(match[3])}`,
      imageUrl: `${urlPrefix}/${encodeURIComponent(file)}`,
    });
    byChapter.set(chNum, list);
  });
  return byChapter;
}

function mergeMapSections(
  current: ChapterSection[],
  chNum: number,
  maps: Array<{ file: string; title: string; imageUrl: string }>,
): ChapterSection[] {
  const next = [...current];
  maps.forEach((map) => {
    const id = `local-map-ch${chNum}-${map.file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const section: ChapterSection = {
      id,
      kind: "dm-notes",
      title: map.title,
      text: `Local battlemap artifact (${map.file}). Click the map to open full size.`,
      imageUrl: map.imageUrl,
    };
    const idx = next.findIndex((s) => s.id === id);
    if (idx >= 0) next[idx] = section;
    else next.push(section);
  });
  return next;
}

export async function runAttachCli(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo,
): Promise<number> {
  let args: CliArgs;
  let mongoEnv: { uri: string; db: string };
  try {
    args = parseAttachArgs(argv);
    if (args.help) {
      io.out(HELP);
      return 0;
    }
    mongoEnv = requireMongoEnv(env);
    applyDnsServers(env);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(`${error.message}\n${USAGE}`);
      return 1;
    }
    throw error;
  }

  const publicRoot = path.resolve(process.cwd(), "public");
  const resolvedDir = path.resolve(process.cwd(), args.mapsDir!);
  const relFromPublic = path.relative(publicRoot, resolvedDir);
  if (relFromPublic.startsWith("..") || path.isAbsolute(relFromPublic)) {
    io.err("mapsDir must be located inside the public/ directory (e.g. public/maps/local/veor)");
    return 1;
  }

  const entries = await fs.readdir(resolvedDir).then((list) => list.sort()).catch(() => null);
  if (!entries) {
    io.err(`Cannot read maps directory: ${args.mapsDir}`);
    return 1;
  }

  const mapsByChapterNum = collectMapsByChapter(
    entries,
    `/${relFromPublic.split(path.sep).join("/")}`,
  );

  printTarget(io, mongoEnv.uri, mongoEnv.db);
  io.out(args.apply ? "Mode: apply" : "Mode: dry-run (nothing written; pass --apply to write)");

  const db = await getDatabase();
  const campaignId = String(args.campaignId ?? "").trim();
  const allCampaigns = await db
    .collection<Campaign>("campaigns")
    .find({}, { projection: { _id: 0, id: 1, chapters: 1 } })
    .toArray();
  const campaign = allCampaigns.find((c) => c.id === campaignId);
  if (!campaign) {
    io.err(`Campaign not found: ${campaignId}`);
    return 1;
  }

  const sortedChapters = [...(campaign.chapters ?? [])].sort((a, b) => a.order - b.order);
  const existingGuide = await loadCampaignGuide(campaign.id);
  const guideByChapterId = new Map(
    (existingGuide?.chapters ?? []).map((c) => [c.chapterId, c.sections]),
  );

  let attachedCount = 0;
  for (let i = 0; i < sortedChapters.length; i++) {
    const chapter = sortedChapters[i];
    const maps = mapsByChapterNum.get(i + 1);
    if (!maps?.length) continue;

    const nextSections = mergeMapSections(guideByChapterId.get(chapter.id) ?? [], i + 1, maps);
    attachedCount += maps.length;
    maps.forEach((m) =>
      io.out(`  ${args.apply ? "attached" : "plan    "} ch${i + 1} (${chapter.id}) -> ${m.imageUrl}`),
    );
    if (args.apply) await saveGuideChapter(campaign.id, chapter.id, nextSections);
  }

  io.out(`Summary: matchedMaps=${attachedCount} mode=${args.apply ? "apply" : "dry-run"}`);
  return 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runAttachCli(process.argv.slice(2))).then((code) => process.exit(code));
}
