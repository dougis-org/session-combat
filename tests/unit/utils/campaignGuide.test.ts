/**
 * @jest-environment node
 */
import {
  CHAPTER_SECTION_LIMITS,
  CampaignGuideValidationError,
  validateChapterSections,
  validateGuideChapters,
} from "@/lib/utils/campaignGuide";
import { CHAPTER_SECTION_KINDS, type ChapterSection } from "@/lib/types";

describe("campaignGuide validation", () => {
  it("T1.5: accepts 60 sections at exact title (200) and text (5000) boundary limits across all valid kinds", () => {
    const sections: ChapterSection[] = Array.from(
      { length: CHAPTER_SECTION_LIMITS.maxPerChapter },
      (_, idx) => ({
        kind: CHAPTER_SECTION_KINDS[idx % CHAPTER_SECTION_KINDS.length],
        title: "t".repeat(CHAPTER_SECTION_LIMITS.titleMaxLength),
        text: "x".repeat(CHAPTER_SECTION_LIMITS.textMaxLength),
      }),
    );

    expect(() => validateChapterSections(sections)).not.toThrow();
    expect(() =>
      validateGuideChapters([{ chapterId: "ch-1", sections }]),
    ).not.toThrow();
  });

  it("accepts sections without optional title and empty chapters array", () => {
    expect(() =>
      validateChapterSections([{ kind: "read-aloud", text: "A misty road." }]),
    ).not.toThrow();
    expect(() => validateGuideChapters([])).not.toThrow();
  });

  it.each<[string, unknown, RegExp]>([
    [
      "non-array sections",
      "not-an-array",
      /sections must be an array/i,
    ],
    [
      "non-object section entry",
      [null],
      /must be an object/i,
    ],
    [
      "unknown kind",
      [{ kind: "secret-lore", text: "Valid text" }],
      /invalid section kind/i,
    ],
    [
      "non-string title",
      [{ kind: "dm-notes", title: 123, text: "Valid text" }],
      /title must be a string/i,
    ],
    [
      "title > 200 chars",
      [{ kind: "dm-notes", title: "a".repeat(201), text: "Valid text" }],
      /title.*200/i,
    ],
    [
      "empty text",
      [{ kind: "read-aloud", text: "" }],
      /text.*non-empty/i,
    ],
    [
      "whitespace-only text",
      [{ kind: "handout", text: "   \n\t  " }],
      /text.*non-empty/i,
    ],
    [
      "non-string text",
      [{ kind: "read-aloud", text: 42 }],
      /text.*non-empty/i,
    ],
    [
      "text > 5000 chars",
      [{ kind: "read-aloud", text: "a".repeat(5001) }],
      /text.*5000/i,
    ],
    [
      "61 sections in a chapter",
      Array.from({ length: 61 }, (_, i) => ({
        kind: "dm-notes",
        text: `Note ${i}`,
      })),
      /at most 60/i,
    ],
  ])("T1.6: rejects %s", (_label, sections, expectedError) => {
    expect(() => validateChapterSections(sections)).toThrow(
      CampaignGuideValidationError,
    );
    expect(() => validateChapterSections(sections)).toThrow(expectedError);
  });

  it.each<[string, unknown, RegExp]>([
    ["non-array chapters", null, /chapters must be an array/i],
    ["non-object chapter entry", ["bad"], /chapter.*object/i],
    ["missing chapterId", [{ chapterId: "", sections: [] }], /chapterId/i],
    [
      "invalid nested section",
      [{ chapterId: "ch-1", sections: [{ kind: "bad", text: "hi" }] }],
      /invalid section kind/i,
    ],
  ])("rejects invalid guide chapters: %s", (_label, chapters, expectedError) => {
    expect(() => validateGuideChapters(chapters)).toThrow(
      CampaignGuideValidationError,
    );
    expect(() => validateGuideChapters(chapters)).toThrow(expectedError);
  });
});
