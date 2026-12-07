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
        id: `sec-${idx}`,
        kind: CHAPTER_SECTION_KINDS[idx % CHAPTER_SECTION_KINDS.length],
        title: "t".repeat(CHAPTER_SECTION_LIMITS.titleMaxLength),
        text: "x".repeat(CHAPTER_SECTION_LIMITS.textMaxLength),
      }),
    );

    expect(() => validateChapterSections(sections)).not.toThrow();
    expect(() => validateGuideChapters([{ chapterId: "ch-1", sections }])).not.toThrow();
  });

  it("accepts sections without optional title and empty chapters array", () => {
    expect(() =>
      validateChapterSections([{ id: "sec-1", kind: "read-aloud", text: "A misty road." }]),
    ).not.toThrow();
    expect(() => validateGuideChapters([])).not.toThrow();
  });

  it.each<[string, unknown, RegExp]>([
    ["non-array sections", "not-an-array", /sections must be an array/i],
    ["missing section id", [{ kind: "read-aloud", text: "Valid text" }], /section id/i],
    ["empty section id", [{ id: "   ", kind: "read-aloud", text: "Valid text" }], /section id/i],
    [
      "duplicate section ids",
      [
        { id: "dup", kind: "read-aloud", text: "First" },
        { id: "dup", kind: "dm-notes", text: "Second" },
      ],
      /unique/i,
    ],
    ["unknown kind", [{ id: "s1", kind: "secret-lore", text: "Valid text" }], /invalid section kind/i],
    ["non-string title", [{ id: "s1", kind: "dm-notes", title: 123, text: "Valid text" }], /title must be a string/i],
    ["title > 200 chars", [{ id: "s1", kind: "dm-notes", title: "a".repeat(201), text: "Valid text" }], /title.*200/i],
    ["empty text", [{ id: "s1", kind: "read-aloud", text: "" }], /text.*non-empty/i],
    ["whitespace-only text", [{ id: "s1", kind: "handout", text: "   \n\t  " }], /text.*non-empty/i],
    ["non-string text", [{ id: "s1", kind: "read-aloud", text: 42 }], /text.*non-empty/i],
    ["text > 5000 chars", [{ id: "s1", kind: "read-aloud", text: "a".repeat(5001) }], /text.*5000/i],
    [
      "61 sections in a chapter",
      Array.from({ length: 61 }, (_, i) => ({ id: `s-${i}`, kind: "dm-notes", text: `Note ${i}` })),
      /at most 60/i,
    ],
  ])("T1.6: rejects %s", (_label, sections, expectedError) => {
    expect(() => validateChapterSections(sections)).toThrow(CampaignGuideValidationError);
    expect(() => validateChapterSections(sections)).toThrow(expectedError);
  });

  it.each<[string, unknown, RegExp]>([
    ["non-array chapters", null, /chapters must be an array/i],
    ["missing chapterId", [{ chapterId: "", sections: [] }], /chapterId/i],
    [
      "invalid nested section",
      [{ chapterId: "ch-1", sections: [{ id: "s1", kind: "bad", text: "hi" }] }],
      /invalid section kind/i,
    ],
  ])("rejects invalid guide chapters: %s", (_label, chapters, expectedError) => {
    expect(() => validateGuideChapters(chapters)).toThrow(CampaignGuideValidationError);
    expect(() => validateGuideChapters(chapters)).toThrow(expectedError);
  });
});
