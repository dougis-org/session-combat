import { z } from "zod";
import {
  CHAPTER_SECTION_KINDS,
  type ChapterSection,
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
