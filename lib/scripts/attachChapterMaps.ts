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
  for (const token of argv) {
    if (token === "--apply") args.apply = true;
    else if (token === "--help" || token === "-h") args.help = true;
    else if (token.startsWith("-")) throw new UsageError(`Unknown option: ${token}`);
    else positional.push(token);
  }
  if (args.help) return args;
  if (positional.length !== 2) {
    throw new UsageError("Expected <campaignId> and <mapsDir> arguments");
  }
  [args.campaignId, args.mapsDir] = positional;
  return args;
}

function formatMapTitle(rawLabel: string): string {
  return rawLabel
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export async function runAttachCli(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo,
): Promise<number> {
  let args: CliArgs;
  try {
    args = parseAttachArgs(argv);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(`${error.message}\n${USAGE}`);
      return 1;
    }
    throw error;
  }

  if (args.help) {
    io.out(HELP);
    return 0;
  }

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
  const resolvedDir = path.resolve(process.cwd(), args.mapsDir!);
  const relFromPublic = path.relative(publicRoot, resolvedDir);
  if (relFromPublic.startsWith("..") || path.isAbsolute(relFromPublic)) {
    io.err("mapsDir must be located inside the public/ directory (e.g. public/maps/local/veor)");
    return 1;
  }

  let entries: string[];
  try {
    entries = (await fs.readdir(resolvedDir)).sort();
  } catch {
    io.err(`Cannot read maps directory: ${args.mapsDir}`);
    return 1;
  }

  const mapsByChapterNum = new Map<number, Array<{ file: string; title: string; imageUrl: string }>>();
  for (const file of entries) {
    const match = MAP_FILE_RE.exec(file);
    if (!match) continue;
    const chNum = Number.parseInt(match[1], 10);
    const title = `Map: ${formatMapTitle(match[3])}`;
    const urlPath = `/${relFromPublic.split(path.sep).join("/")}/${encodeURIComponent(file)}`;
    const list = mapsByChapterNum.get(chNum) ?? [];
    list.push({ file, title, imageUrl: urlPath });
    mapsByChapterNum.set(chNum, list);
  }

  printTarget(io, mongoEnv.uri, mongoEnv.db);
  io.out(
    args.apply
      ? "Mode: apply"
      : "Mode: dry-run (nothing written; pass --apply to write)",
  );

  const db = await getDatabase();
  const campaign = await db
    .collection<Campaign>("campaigns")
    .findOne({ id: args.campaignId! });
  if (!campaign) {
    io.err(`Campaign not found: ${args.campaignId}`);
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
    const chNum = i + 1;
    const maps = mapsByChapterNum.get(chNum);
    if (!maps || maps.length === 0) continue;

    const currentSections = guideByChapterId.get(chapter.id) ?? [];
    const nextSections: ChapterSection[] = [...currentSections];

    for (const map of maps) {
      const sectionId = `local-map-ch${chNum}-${map.file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const newSection: ChapterSection = {
        id: sectionId,
        kind: "dm-notes",
        title: map.title,
        text: `Local battlemap artifact (${map.file}). Click the map to open full size.`,
        imageUrl: map.imageUrl,
      };
      const existingIdx = nextSections.findIndex((s) => s.id === sectionId);
      if (existingIdx >= 0) {
        nextSections[existingIdx] = newSection;
      } else {
        nextSections.push(newSection);
      }
      attachedCount++;
      io.out(`  ${args.apply ? "attached" : "plan    "} ch${chNum} (${chapter.id}) -> ${map.imageUrl}`);
    }

    if (args.apply) {
      await saveGuideChapter(campaign.id, chapter.id, nextSections);
    }
  }

  io.out(`Summary: matchedMaps=${attachedCount} mode=${args.apply ? "apply" : "dry-run"}`);
  return 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runAttachCli(process.argv.slice(2))).then((code) => process.exit(code));
}
