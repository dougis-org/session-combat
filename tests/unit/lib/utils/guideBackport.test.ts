import {
  backportGuideId,
  buildBackportGuide,
  matchChapters,
  normalizeTitle,
  type ChapterKey,
} from "../../../../lib/utils/guideBackport";
import type { TemplateChapter } from "../../../../lib/types";

describe("guideBackport pure helpers", () => {
  describe("normalizeTitle", () => {
    it("trims, collapses internal whitespace, normalizes Unicode to NFC, and preserves case", () => {
      expect(normalizeTitle("  Death   House\t\n ")).toBe("Death House");
      // NFD "e\u0301" -> NFC "\u00e9"
      expect(normalizeTitle("Cafe\u0301  du  Nord")).toBe("Caf\u00e9 du Nord");
      expect(normalizeTitle("Alpha")).not.toBe(normalizeTitle("alpha"));
    });
  });

  describe("matchChapters (TC-4)", () => {
    const ch = (id: string, order: number, title: string): ChapterKey => ({
      id,
      order,
      title,
    });

    it.each<[string, ChapterKey[], ChapterKey[], ReturnType<typeof matchChapters>]>([
      [
        "exact chapters with different ids",
        [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")],
        [ch("c1", 1, "A"), ch("c2", 2, "B"), ch("c3", 3, "C")],
        {
          ok: true,
          pairs: [
            { templateChapterId: "t1", campaignChapterId: "c1" },
            { templateChapterId: "t2", campaignChapterId: "c2" },
            { templateChapterId: "t3", campaignChapterId: "c3" },
          ],
        },
      ],
      [
        "whitespace and Unicode NFC/NFD differences",
        [ch("t1", 1, "A  B\u00e9")],
        [ch("c1", 1, " A B\u0065\u0301 ")],
        { ok: true, pairs: [{ templateChapterId: "t1", campaignChapterId: "c1" }] },
      ],
      [
        "0-indexed campaign vs 1-indexed template",
        [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")],
        [ch("c1", 0, "A"), ch("c2", 1, "B"), ch("c3", 2, "C")],
        {
          ok: true,
          pairs: [
            { templateChapterId: "t1", campaignChapterId: "c1" },
            { templateChapterId: "t2", campaignChapterId: "c2" },
            { templateChapterId: "t3", campaignChapterId: "c3" },
          ],
        },
      ],
      ["empty chapter lists", [], [], { ok: true, pairs: [] }],
      [
        "non-integer numeric order",
        [ch("t1", 1.5, "Interlude")],
        [ch("c1", 1.5, "Interlude")],
        { ok: true, pairs: [{ templateChapterId: "t1", campaignChapterId: "c1" }] },
      ],
      ["mixed order offsets", [ch("t1", 1, "A"), ch("t2", 2, "B")], [ch("c1", 0, "A"), ch("c2", 2, "B")], { ok: false, reason: "no-match" }],
      ["NaN order", [ch("t1", Number.NaN, "A")], [ch("c1", Number.NaN, "A")], { ok: false, reason: "no-match" }],
      ["reordered chapters", [ch("t1", 1, "A"), ch("t2", 2, "B")], [ch("c1", 1, "B"), ch("c2", 2, "A")], { ok: false, reason: "no-match" }],
      ["renamed chapters", [ch("t1", 1, "A"), ch("t2", 2, "B")], [ch("c1", 1, "A"), ch("c2", 2, "B2")], { ok: false, reason: "no-match" }],
      ["case changes", [ch("t1", 1, "A")], [ch("c1", 1, "a")], { ok: false, reason: "no-match" }],
      ["deleted chapter", [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")], [ch("c1", 1, "A"), ch("c3", 3, "C")], { ok: false, reason: "count-differs" }],
      ["extra chapter", [ch("t1", 1, "A"), ch("t2", 2, "B")], [ch("c1", 1, "A"), ch("c2", 2, "B"), ch("c3", 3, "X")], { ok: false, reason: "count-differs" }],
      ["duplicate template key", [ch("t1", 1, "A"), ch("t2", 1, " A ")], [ch("c1", 1, "A")], { ok: false, reason: "duplicate-key" }],
      ["duplicate campaign key", [ch("t1", 1, "A")], [ch("c1", 1, "A"), ch("c2", 1, "A")], { ok: false, reason: "duplicate-key" }],
    ])("handles %s", (_label, tpl, cmp, expected) => {
      expect(matchChapters(tpl, cmp)).toEqual(expected);
    });
  });

  describe("backportGuideId and buildBackportGuide (TC-5)", () => {
    it("formats deterministic guide id", () => {
      expect(backportGuideId("camp-123")).toBe("guide-backport-camp-123");
    });

    it("maps sectioned chapters in template order, skips unsectioned chapters, and omits timestamps", () => {
      const templateChapters: TemplateChapter[] = [
        {
          id: "t1",
          order: 1,
          title: "One",
          sections: [{ id: "s1", kind: "read-aloud", title: "Intro", text: "Hello" }],
        },
        {
          id: "t2",
          order: 2,
          title: "Two",
          sections: [],
        },
        {
          id: "t3",
          order: 3,
          title: "Three",
        },
        {
          id: "t4",
          order: 4,
          title: "Four",
          sections: [{ id: "s4", kind: "dm-notes", text: "Secret" }],
        },
      ];
      const pairs = [
        { templateChapterId: "t1", campaignChapterId: "c1" },
        { templateChapterId: "t2", campaignChapterId: "c2" },
        { templateChapterId: "t3", campaignChapterId: "c3" },
        { templateChapterId: "t4", campaignChapterId: "c4" },
      ];

      const guide = buildBackportGuide("camp-42", templateChapters, pairs);
      expect(guide).toEqual({
        id: "guide-backport-camp-42",
        campaignId: "camp-42",
        chapters: [
          {
            chapterId: "c1",
            sections: [{ id: "s1", kind: "read-aloud", title: "Intro", text: "Hello" }],
          },
          {
            chapterId: "c4",
            sections: [{ id: "s4", kind: "dm-notes", text: "Secret" }],
          },
        ],
      });
      expect("createdAt" in guide).toBe(false);
      expect("updatedAt" in guide).toBe(false);
    });
  });
});
