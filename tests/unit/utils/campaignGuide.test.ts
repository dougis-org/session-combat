/**
 * @jest-environment node
 */
import {
  CHAPTER_SECTION_LIMITS,
  CampaignGuideValidationError,
  validateChapterSections,
  validateGuideChapters,
} from "@/lib/utils/campaignGuide";
import { CHAPTER_SECTION_KINDS } from "@/lib/types";

const BOUNDARY_60 = Array.from({ length: CHAPTER_SECTION_LIMITS.maxPerChapter }, (_, i) => ({
  id: `sec-${i}`,
  kind: CHAPTER_SECTION_KINDS[i % CHAPTER_SECTION_KINDS.length],
  title: "t".repeat(CHAPTER_SECTION_LIMITS.titleMaxLength),
  text: "x".repeat(CHAPTER_SECTION_LIMITS.textMaxLength),
}));

const OVER_60 = [...BOUNDARY_60, { id: "sec-60", kind: "dm-notes" as const, text: "Extra" }];

describe("campaignGuide validation", () => {
  it("T1.5: accepts 60 sections at exact boundary limits and sections without title", () => {
    expect(validateChapterSections.bind(null, BOUNDARY_60)).not.toThrow();
    expect(validateGuideChapters.bind(null, [{ chapterId: "ch-1", sections: BOUNDARY_60 }])).not.toThrow();
    expect(
      validateChapterSections.bind(null, [{ id: "sec-1", kind: "read-aloud", text: "A misty road." }]),
    ).not.toThrow();
    expect(validateGuideChapters.bind(null, [])).not.toThrow();
  });

  it.each<[string, (input: unknown) => void, unknown, RegExp]>([
    ["non-array sections", validateChapterSections, "not-an-array", /sections must be an array/i],
    ["missing section id", validateChapterSections, [{ kind: "read-aloud", text: "Valid text" }], /section id/i],
    ["empty section id", validateChapterSections, [{ id: "   ", kind: "read-aloud", text: "Valid text" }], /section id/i],
    [
      "duplicate section ids",
      validateChapterSections,
      [{ id: "dup", kind: "read-aloud", text: "First" }, { id: "dup", kind: "dm-notes", text: "Second" }],
      /unique/i,
    ],
    ["unknown kind", validateChapterSections, [{ id: "s1", kind: "secret-lore", text: "Valid text" }], /invalid section kind/i],
    ["non-string title", validateChapterSections, [{ id: "s1", kind: "dm-notes", title: 123, text: "Valid text" }], /title must be a string/i],
    ["title > 200 chars", validateChapterSections, [{ id: "s1", kind: "dm-notes", title: "a".repeat(201), text: "Valid text" }], /title.*200/i],
    ["empty text", validateChapterSections, [{ id: "s1", kind: "read-aloud", text: "" }], /text.*non-empty/i],
    ["whitespace-only text", validateChapterSections, [{ id: "s1", kind: "handout", text: "   \n\t  " }], /text.*non-empty/i],
    ["non-string text", validateChapterSections, [{ id: "s1", kind: "read-aloud", text: 42 }], /text.*non-empty/i],
    ["text > 5000 chars", validateChapterSections, [{ id: "s1", kind: "read-aloud", text: "a".repeat(5001) }], /text.*5000/i],
    ["61 sections in a chapter", validateChapterSections, OVER_60, /at most 60/i],
    ["non-array chapters", validateGuideChapters, null, /chapters must be an array/i],
    ["missing chapterId", validateGuideChapters, [{ chapterId: "", sections: [] }], /chapterId/i],
    ["invalid nested section", validateGuideChapters, [{ chapterId: "ch-1", sections: [{ id: "s1", kind: "bad", text: "hi" }] }], /invalid section kind/i],
    ["javascript imageUrl", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "javascript:alert(1)" }], /imageUrl/i],
    ["data URI imageUrl", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "data:image/png;base64,AAA" }], /imageUrl/i],
    ["http imageUrl", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "http://example.com/map.png" }], /imageUrl/i],
    ["protocol-relative imageUrl", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "//evil.example/map.png" }], /imageUrl/i],
    ["path traversal imageUrl", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "/maps/../etc/passwd" }], /imageUrl/i],
    ["imageUrl > 500 chars", validateChapterSections, [{ id: "s1", kind: "dm-notes", text: "map", imageUrl: "/" + "a".repeat(500) }], /imageUrl.*500/i],
  ])("T1.6: rejects %s", (_label, validator, input, expectedError) => {
    const run = validator.bind(null, input);
    expect(run).toThrow(CampaignGuideValidationError);
    expect(run).toThrow(expectedError);
  });

  it("accepts valid relative and https imageUrl values", () => {
    expect(
      validateChapterSections.bind(null, [
        { id: "s1", kind: "dm-notes", title: "Map", text: "Area map", imageUrl: "/maps/local/veor/ch01.webp" },
        { id: "s2", kind: "handout", title: "Remote", text: "Remote map", imageUrl: "https://example.com/map.png" },
      ]),
    ).not.toThrow();
  });
});
