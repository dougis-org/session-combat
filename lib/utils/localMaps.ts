import fs from "node:fs";
import path from "node:path";
import type { ChapterSection, TemplateChapter } from "../types";

export const LOCAL_MAP_FILE_RE =
  /^(?:ch)?0?(\d+)[-_ ](?:(\d+)[-_ ])?(.+)\.(png|jpe?g|webp)$/i;

/**
 * Parse a local map directory into chapter-numbered ChapterSection entries
 * (1-indexed chapter number -> sorted map sections). Returns an empty Map if
 * the directory does not exist.
 */
export function scanLocalMapDir(
  resolvedDir: string,
  urlPrefix: string,
): Map<number, ChapterSection[]> {
  const byChapter = new Map<number, ChapterSection[]>();
  if (!fs.existsSync(resolvedDir)) return byChapter;

  let entries: string[];
  try {
    entries = fs.readdirSync(resolvedDir).sort();
  } catch {
    return byChapter;
  }

  for (const file of entries) {
    const match = LOCAL_MAP_FILE_RE.exec(file);
    if (!match) continue;
    const chNum = Number.parseInt(match[1], 10);
    const title = `Map: ${match[3]
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim()}`;
    const list = byChapter.get(chNum) ?? [];
    list.push({
      id: `local-map-ch${chNum}-${file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      kind: "dm-notes",
      title,
      text: `Local battlemap artifact (${file}). Click the map to open full size.`,
      imageUrl: `${urlPrefix}/${encodeURIComponent(file)}`,
    });
    byChapter.set(chNum, list);
  }
  return byChapter;
}

/**
 * Automatically attach any local maps found in `public/maps/local/<moduleName>/`
 * onto matching template chapters (by sorted 1-based chapter position).
 * Safe no-op when no local map directory exists (e.g., CI or fresh clones).
 */
export function attachDiscoveredLocalMaps(
  moduleName: string,
  chapters: TemplateChapter[],
  publicRoot: string = path.resolve(process.cwd(), "public"),
): TemplateChapter[] {
  const folder = moduleName.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
  const resolvedDir = path.join(publicRoot, "maps", "local", folder);
  const mapsByCh = scanLocalMapDir(resolvedDir, `/maps/local/${folder}`);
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
