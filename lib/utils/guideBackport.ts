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
): { ok: true; byOrder: Map<number, Map<string, ChapterKey>> } | { ok: false; reason: "duplicate-key" } {
  const byOrder = new Map<number, Map<string, ChapterKey>>();
  for (const ch of chapters) {
    const normTitle = normalizeTitle(ch.title);
    let byTitle = byOrder.get(ch.order);
    if (!byTitle) {
      byTitle = new Map<string, ChapterKey>();
      byOrder.set(ch.order, byTitle);
    }
    if (byTitle.has(normTitle)) {
      return { ok: false, reason: "duplicate-key" };
    }
    byTitle.set(normTitle, ch);
  }
  return { ok: true, byOrder };
}

function tryPairWithOffset(
  templateChapters: ChapterKey[],
  cmpByOrder: Map<number, Map<string, ChapterKey>>,
  orderOffset: number,
): ChapterPair[] | null {
  const pairs: ChapterPair[] = [];
  for (const tpl of templateChapters) {
    if (Number.isNaN(tpl.order)) return null;
    const expectedCampaignOrder = tpl.order - orderOffset;
    const normTitle = normalizeTitle(tpl.title);
    const match = cmpByOrder.get(expectedCampaignOrder)?.get(normTitle);
    if (!match || match.order !== expectedCampaignOrder) {
      return null;
    }
    pairs.push({
      templateChapterId: tpl.id,
      campaignChapterId: match.id,
    });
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
  if (!tplIndex.ok) return tplIndex;

  const cmpIndex = indexByKey(campaignChapters);
  if (!cmpIndex.ok) return cmpIndex;

  if (templateChapters.length !== campaignChapters.length) {
    return { ok: false, reason: "count-differs" };
  }

  const exactPairs = tryPairWithOffset(templateChapters, cmpIndex.byOrder, 0);
  if (exactPairs) {
    return { ok: true, pairs: exactPairs };
  }

  // Handle campaigns re-indexed 0..N-1 against 1..N seeded templates
  const zeroIndexedPairs = tryPairWithOffset(templateChapters, cmpIndex.byOrder, 1);
  if (zeroIndexedPairs) {
    return { ok: true, pairs: zeroIndexedPairs };
  }

  return { ok: false, reason: "no-match" };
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
