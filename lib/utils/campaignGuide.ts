import { z } from "zod";
import {
  CHAPTER_SECTION_KINDS,
  type ChapterSection,
} from "@/lib/types";

export const CHAPTER_SECTION_LIMITS = {
  titleMaxLength: 200,
  textMaxLength: 5000,
  imageUrlMaxLength: 500,
  maxPerChapter: 60,
} as const;

export function isSafeSectionImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > CHAPTER_SECTION_LIMITS.imageUrlMaxLength) {
    return false;
  }
  // Allow site-relative paths (/maps/..., /api/...) without protocol-relative // or .. traversal
  if (trimmed.startsWith("/")) {
    if (trimmed.startsWith("//")) return false;
    return !trimmed.split("/").some((segment) => segment === "..");
  }
  // Allow explicit https:// URLs only (rejects javascript:, data:, http:, vbscript:, etc.)
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export class CampaignGuideValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CampaignGuideValidationError";
  }
}

export const chapterSectionSchema = z.object({
  id: z
    .string({ error: "section id must be a non-empty string" })
    .trim()
    .min(1, "section id must be a non-empty string"),
  kind: z.enum(CHAPTER_SECTION_KINDS, {
    error: `invalid section kind; expected one of ${CHAPTER_SECTION_KINDS.join(", ")}`,
  }),
  title: z
    .string({ error: "title must be a string" })
    .max(
      CHAPTER_SECTION_LIMITS.titleMaxLength,
      `title exceeds maximum length of ${CHAPTER_SECTION_LIMITS.titleMaxLength} characters`,
    )
    .optional(),
  text: z
    .string({ error: "text must be a non-empty string" })
    .max(
      CHAPTER_SECTION_LIMITS.textMaxLength,
      `text exceeds maximum length of ${CHAPTER_SECTION_LIMITS.textMaxLength} characters`,
    )
    .refine((value) => value.trim().length > 0, {
      message: "text must be a non-empty string",
    }),
  imageUrl: z
    .string({ error: "imageUrl must be a string" })
    .max(
      CHAPTER_SECTION_LIMITS.imageUrlMaxLength,
      `imageUrl exceeds maximum length of ${CHAPTER_SECTION_LIMITS.imageUrlMaxLength} characters`,
    )
    .refine(isSafeSectionImageUrl, {
      message: "imageUrl must be a safe relative /path or https:// URL",
    })
    .optional(),
});

export const chapterSectionsSchema = z
  .array(chapterSectionSchema, { error: "sections must be an array" })
  .max(
    CHAPTER_SECTION_LIMITS.maxPerChapter,
    `at most ${CHAPTER_SECTION_LIMITS.maxPerChapter} sections are allowed`,
  )
  .refine(
    (sections) => new Set(sections.map((section) => section.id)).size === sections.length,
    { message: "section ids must be unique within a chapter" },
  );

export const guideChaptersSchema = z.array(
  z.object({
    chapterId: z
      .string({ error: "chapterId must be a non-empty string" })
      .trim()
      .min(1, "chapterId must be a non-empty string"),
    sections: chapterSectionsSchema,
  }),
  { error: "Guide chapters must be an array" },
);

function parseOrThrow<T>(
  schema: z.ZodType<T>,
  value: unknown,
  prefix?: string,
): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const issue = result.error.issues[0];
  const path = issue.path.join(".");
  const location = [prefix, path].filter(Boolean).join(" ");
  throw new CampaignGuideValidationError(
    location ? `${location}: ${issue.message}` : issue.message,
  );
}

export function validateChapterSections(
  sections: unknown,
  chapterLabel = "chapter",
): asserts sections is ChapterSection[] {
  parseOrThrow(chapterSectionsSchema, sections, chapterLabel);
}

export function validateGuideChapters(chapters: unknown): void {
  parseOrThrow(guideChaptersSchema, chapters);
}
