import type {
  CampaignChapter,
  CampaignGuide,
  CampaignGuideChapter,
  TemplateChapter,
} from "../types";

export type ChapterKey = Pick<CampaignChapter, "id" | "title" | "order">;

export type SkipReason =
  | "no-template"
  | "template-not-found"
  | "template-no-sections"
  | "guide-exists"
  | "count-differs"
  | "no-match"
  | "duplicate-key"
  | "invalid-sections"
  | "campaign-not-found";

export interface ChapterPair {
  templateChapterId: string;
  campaignChapterId: string;
}

export type MatchResult =
  | { ok: true; pairs: ChapterPair[] }
  | { ok: false; reason: "duplicate-key" | "count-differs" | "no-match" };

/**
 * Normalize a chapter title for strict backport matching:
 * Unicode NFC, trim leading/trailing whitespace, collapse internal whitespace
 * runs to a single ASCII space. Case-SENSITIVE.
 */
export function normalizeTitle(title: string): string {
  return title.normalize("NFC").trim().replace(/\s+/g, " ");
}

function indexByKey(
  chapters: ChapterKey[],
): Map<string, ChapterKey> | null {
  const map = new Map<string, ChapterKey>();
  for (const ch of chapters) {
    const key = `${ch.order}\0${normalizeTitle(ch.title)}`;
    if (map.has(key)) return null;
    map.set(key, ch);
  }
  return map;
}

function tryPairWithOffset(
  templateChapters: ChapterKey[],
  cmpIndex: Map<string, ChapterKey>,
  orderOffset: number,
): ChapterPair[] | null {
  const pairs: ChapterPair[] = [];
  for (const tpl of templateChapters) {
    if (Number.isNaN(tpl.order)) return null;
    const expectedOrder = tpl.order - orderOffset;
    const match = cmpIndex.get(`${expectedOrder}\0${normalizeTitle(tpl.title)}`);
    if (!match) return null;
    pairs.push({ templateChapterId: tpl.id, campaignChapterId: match.id });
  }
  return pairs;
}

/**
 * Strict, all-or-nothing chapter matcher between a template and a campaign.
 * Key = (order, normalizeTitle(title)), with numeric `===` comparison on `order`.
 * Also accepts a uniform 0-based campaign vs 1-based template order offset (+1
 * on every chapter) when every title and relative position matches identically.
 */
export function matchChapters(
  templateChapters: ChapterKey[],
  campaignChapters: ChapterKey[],
): MatchResult {
  const tplIndex = indexByKey(templateChapters);
  const cmpIndex = indexByKey(campaignChapters);
  if (!tplIndex || !cmpIndex) return { ok: false, reason: "duplicate-key" };
  if (templateChapters.length !== campaignChapters.length) {
    return { ok: false, reason: "count-differs" };
  }

  const pairs =
    tryPairWithOffset(templateChapters, cmpIndex, 0) ??
    tryPairWithOffset(templateChapters, cmpIndex, 1);
  return pairs ? { ok: true, pairs } : { ok: false, reason: "no-match" };
}

/** Deterministic guide id for backported guides (used for safe rollback). */
export function backportGuideId(campaignId: string): string {
  return `guide-backport-${campaignId}`;
}

/**
 * Build a CampaignGuide payload (without timestamps — owned by the repo layer)
 * mirroring the copy route: iterate templateChapters in array order, emit only
 * chapters with non-empty sections keyed by the matched campaign chapter id.
 */
export function buildBackportGuide(
  campaignId: string,
  templateChapters: TemplateChapter[],
  pairs: ChapterPair[],
): Omit<CampaignGuide, "createdAt" | "updatedAt"> {
  const pairMap = new Map(pairs.map((p) => [p.templateChapterId, p.campaignChapterId]));
  const chapters: CampaignGuideChapter[] = [];

  for (const ch of templateChapters) {
    if (!Array.isArray(ch.sections) || ch.sections.length === 0) continue;
    const campaignChapterId = pairMap.get(ch.id);
    if (!campaignChapterId) continue;
    chapters.push({
      chapterId: campaignChapterId,
      sections: ch.sections,
    });
  }

  return {
    id: backportGuideId(campaignId),
    campaignId,
    chapters,
  };
}
