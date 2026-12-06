import {
  CHAPTER_SECTION_KINDS,
  type ChapterSection,
  type ChapterSectionKind,
} from "@/lib/types";

export const CHAPTER_SECTION_LIMITS = {
  titleMaxLength: 200,
  textMaxLength: 5000,
  maxPerChapter: 60,
} as const;

export class CampaignGuideValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CampaignGuideValidationError";
  }
}

const VALID_KINDS: ReadonlySet<string> = new Set<string>(CHAPTER_SECTION_KINDS);

function isChapterSectionKind(value: unknown): value is ChapterSectionKind {
  return typeof value === "string" && VALID_KINDS.has(value);
}

export function validateChapterSections(
  sections: unknown,
  chapterLabel = "chapter",
): asserts sections is ChapterSection[] {
  if (!Array.isArray(sections)) {
    throw new CampaignGuideValidationError(
      `${chapterLabel}: sections must be an array`,
    );
  }

  if (sections.length > CHAPTER_SECTION_LIMITS.maxPerChapter) {
    throw new CampaignGuideValidationError(
      `${chapterLabel}: at most ${CHAPTER_SECTION_LIMITS.maxPerChapter} sections are allowed (got ${sections.length})`,
    );
  }

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const prefix = `${chapterLabel} section[${i}]`;

    if (!section || typeof section !== "object") {
      throw new CampaignGuideValidationError(`${prefix}: must be an object`);
    }

    const record = section as Record<string, unknown>;

    if (!isChapterSectionKind(record.kind)) {
      throw new CampaignGuideValidationError(
        `${prefix}: invalid section kind "${String(record.kind)}"; expected one of ${CHAPTER_SECTION_KINDS.join(", ")}`,
      );
    }

    if (record.title !== undefined) {
      if (typeof record.title !== "string") {
        throw new CampaignGuideValidationError(
          `${prefix}: title must be a string`,
        );
      }
      if (record.title.length > CHAPTER_SECTION_LIMITS.titleMaxLength) {
        throw new CampaignGuideValidationError(
          `${prefix}: title exceeds maximum length of ${CHAPTER_SECTION_LIMITS.titleMaxLength} characters`,
        );
      }
    }

    if (typeof record.text !== "string" || record.text.trim().length === 0) {
      throw new CampaignGuideValidationError(
        `${prefix}: text must be a non-empty string`,
      );
    }

    if (record.text.length > CHAPTER_SECTION_LIMITS.textMaxLength) {
      throw new CampaignGuideValidationError(
        `${prefix}: text exceeds maximum length of ${CHAPTER_SECTION_LIMITS.textMaxLength} characters`,
      );
    }
  }
}

export function validateGuideChapters(chapters: unknown): void {
  if (!Array.isArray(chapters)) {
    throw new CampaignGuideValidationError("Guide chapters must be an array");
  }

  for (let i = 0; i < chapters.length; i++) {
    const entry = chapters[i];
    const label = `chapter[${i}]`;

    if (!entry || typeof entry !== "object") {
      throw new CampaignGuideValidationError(`${label}: must be an object`);
    }

    const record = entry as Record<string, unknown>;
    if (
      typeof record.chapterId !== "string" ||
      record.chapterId.trim().length === 0
    ) {
      throw new CampaignGuideValidationError(
        `${label}: chapterId must be a non-empty string`,
      );
    }

    validateChapterSections(record.sections, `chapter(${record.chapterId})`);
  }
}
