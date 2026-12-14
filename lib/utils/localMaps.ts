import fs from "node:fs";
import path from "node:path";
import type { Db } from "mongodb";
import type { ChapterSection, TemplateChapter } from "../types";

export const LOCAL_MAP_FILE_RE =
  /^(?:ch)?0?(\d+)[-_ ](?:(\d+)[-_ ])?(.+)\.(png|jpe?g|webp)$/i;

export function normalizeModuleKey(moduleName: string): string {
  return moduleName.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
}

export function mimeTypeForFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
}

export function buildTemplateMapUrl(mapId: string): string {
  return `/api/template-maps/${mapId}`;
}

export function parseMapFilename(
  file: string,
): { chNum: number; title: string; sectionId: string } | null {
  const match = LOCAL_MAP_FILE_RE.exec(file);
  if (!match) return null;
  const chNum = Number.parseInt(match[1], 10);
  const title = `Map: ${match[3]
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()}`;
  const sectionId = `local-map-ch${chNum}-${file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return { chNum, title, sectionId };
}

function makeMapSection(
  file: string,
  parsed: { title: string; sectionId: string },
  imageUrl: string,
): ChapterSection {
  return {
    id: parsed.sectionId,
    kind: "dm-notes",
    title: parsed.title,
    text: `Battlemap artifact (${file}). Click the map to open full size.`,
    imageUrl,
  };
}

function isWithinRoot(root: string, target: string): boolean {
  const rel = path.relative(root, target);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

/**
 * Resolve a map directory relative to `baseRoot` and verify it stays strictly
 * inside `baseRoot` and exists as a directory. Returns null otherwise.
 */
export function resolveSafeMapDir(baseRoot: string, candidateDir: string): string | null {
  const resolvedRoot = path.resolve(baseRoot);
  const resolvedDir = path.resolve(resolvedRoot, candidateDir);
  if (!isWithinRoot(resolvedRoot, resolvedDir)) return null;
  try {
    // nosemgrep: javascript.pathtraversal.rule-non-literal-fs-filename
    return fs.statSync(resolvedDir).isDirectory() ? resolvedDir : null;
  } catch {
    return null;
  }
}

/**
 * Scan a local map directory and (when not dryRun) upsert every matching image
 * into MongoDB GridFS (`templateMaps` bucket), returning chapter-grouped
 * ChapterSections whose `imageUrl` points to `/api/template-maps/<mapId>`.
 */
export async function ingestLocalMapDirToMongo(
  db: Db,
  moduleKey: string,
  resolvedDir: string,
  options: { dryRun?: boolean } = {},
): Promise<Map<number, ChapterSection[]>> {
  const byChapter = new Map<number, ChapterSection[]>();
  const safeDir = resolveSafeMapDir(process.cwd(), resolvedDir);
  if (!safeDir) return byChapter;

  let entries: string[];
  try {
    // nosemgrep: javascript.pathtraversal.rule-non-literal-fs-filename
    entries = fs.readdirSync(safeDir).sort();
  } catch {
    return byChapter;
  }

  for (const file of entries) {
    if (path.basename(file) !== file) continue;
    const parsed = parseMapFilename(file);
    if (!parsed) continue;
    let imageUrl = buildTemplateMapUrl("dry-run");
    if (!options.dryRun) {
      const filePath = path.resolve(safeDir, file);
      if (!isWithinRoot(safeDir, filePath)) continue;
      const { upsertTemplateMap } = await import("../gridfs");
      // nosemgrep: javascript.pathtraversal.rule-non-literal-fs-filename
      const data = fs.readFileSync(filePath);
      const mapId = await upsertTemplateMap(db, {
        moduleKey,
        filename: file,
        contentType: mimeTypeForFilename(file),
        data,
      });
      imageUrl = buildTemplateMapUrl(mapId);
    }
    const list = byChapter.get(parsed.chNum) ?? [];
    list.push(makeMapSection(file, parsed, imageUrl));
    byChapter.set(parsed.chNum, list);
  }
  return byChapter;
}

/**
 * Attach maps stored in MongoDB GridFS (`templateMaps` bucket) onto matching
 * template chapters (by sorted 1-based chapter position). If local map files
 * exist under `public/maps/local/<moduleKey>/`, they are upserted into MongoDB
 * first so newly added maps are persisted automatically.
 */
export async function attachTemplateMapsFromMongo(
  db: Db,
  moduleName: string,
  chapters: TemplateChapter[],
  publicRoot: string = path.resolve(process.cwd(), "public"),
): Promise<TemplateChapter[]> {
  const filesCol = db?.collection?.("templateMaps.files") as { find?: unknown } | undefined;
  if (!filesCol || typeof filesCol.find !== "function") {
    return chapters;
  }

  const moduleKey = normalizeModuleKey(moduleName);
  const localMapsBase = path.resolve(publicRoot, "maps", "local");
  const safeDir = resolveSafeMapDir(localMapsBase, moduleKey);
  if (safeDir) {
    await ingestLocalMapDirToMongo(db, moduleKey, safeDir);
  }

  const { listTemplateMapsByModule } = await import("../gridfs");
  const stored = await listTemplateMapsByModule(db, moduleKey);
  if (stored.length === 0) return chapters;

  const mapsByCh = new Map<number, ChapterSection[]>();
  for (const item of stored) {
    const parsed = parseMapFilename(item.filename);
    if (!parsed) continue;
    const list = mapsByCh.get(parsed.chNum) ?? [];
    list.push(makeMapSection(item.filename, parsed, buildTemplateMapUrl(item.id)));
    mapsByCh.set(parsed.chNum, list);
  }
  if (mapsByCh.size === 0) return chapters;

  const sorted = [...chapters].sort((a, b) => a.order - b.order);
  return sorted.map((ch, idx) => {
    const incoming = mapsByCh.get(idx + 1);
    if (!incoming) return ch;
    const incomingIds = new Set(incoming.map((s) => s.id));
    const kept = (ch.sections ?? []).filter((s) => !incomingIds.has(s.id));
    return { ...ch, sections: [...kept, ...incoming] };
  });
}
