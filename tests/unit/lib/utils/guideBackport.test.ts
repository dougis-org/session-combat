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

    it("matches exact chapters with different ids", () => {
      const tpl = [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")];
      const cmp = [ch("c1", 1, "A"), ch("c2", 2, "B"), ch("c3", 3, "C")];
      expect(matchChapters(tpl, cmp)).toEqual({
        ok: true,
        pairs: [
          { templateChapterId: "t1", campaignChapterId: "c1" },
          { templateChapterId: "t2", campaignChapterId: "c2" },
          { templateChapterId: "t3", campaignChapterId: "c3" },
        ],
      });
    });

    it("matches when titles differ only by whitespace or Unicode NFC/NFD", () => {
      const tpl = [ch("t1", 1, "A  B\u00e9")];
      const cmp = [ch("c1", 1, " A B\u0065\u0301 ")];
      expect(matchChapters(tpl, cmp)).toEqual({
        ok: true,
        pairs: [{ templateChapterId: "t1", campaignChapterId: "c1" }],
      });
    });

    it("matches 0-indexed campaign chapters against 1-indexed template chapters when all titles match in order", () => {
      const tpl = [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")];
      const cmp = [ch("c1", 0, "A"), ch("c2", 1, "B"), ch("c3", 2, "C")];
      expect(matchChapters(tpl, cmp)).toEqual({
        ok: true,
        pairs: [
          { templateChapterId: "t1", campaignChapterId: "c1" },
          { templateChapterId: "t2", campaignChapterId: "c2" },
          { templateChapterId: "t3", campaignChapterId: "c3" },
        ],
      });
    });

    it("rejects mixed/non-uniform order offsets", () => {
      const tpl = [ch("t1", 1, "A"), ch("t2", 2, "B")];
      const cmp = [ch("c1", 0, "A"), ch("c2", 2, "B")];
      expect(matchChapters(tpl, cmp)).toEqual({ ok: false, reason: "no-match" });
    });

    it("matches empty chapter lists", () => {
      expect(matchChapters([], [])).toEqual({ ok: true, pairs: [] });
    });

    it("matches non-integer numeric order when equal", () => {
      const tpl = [ch("t1", 1.5, "Interlude")];
      const cmp = [ch("c1", 1.5, "Interlude")];
      expect(matchChapters(tpl, cmp)).toEqual({
        ok: true,
        pairs: [{ templateChapterId: "t1", campaignChapterId: "c1" }],
      });
    });

    it("returns no-match when order is NaN", () => {
      expect(matchChapters([ch("t1", Number.NaN, "A")], [ch("c1", Number.NaN, "A")])).toEqual({
        ok: false,
        reason: "no-match",
      });
    });

    it("returns no-match for reordered chapters", () => {
      const tpl = [ch("t1", 1, "A"), ch("t2", 2, "B")];
      const cmp = [ch("c1", 1, "B"), ch("c2", 2, "A")];
      expect(matchChapters(tpl, cmp)).toEqual({ ok: false, reason: "no-match" });
    });

    it("returns no-match for renamed chapters", () => {
      const tpl = [ch("t1", 1, "A"), ch("t2", 2, "B")];
      const cmp = [ch("c1", 1, "A"), ch("c2", 2, "B2")];
      expect(matchChapters(tpl, cmp)).toEqual({ ok: false, reason: "no-match" });
    });

    it("returns no-match for case changes", () => {
      expect(matchChapters([ch("t1", 1, "A")], [ch("c1", 1, "a")])).toEqual({
        ok: false,
        reason: "no-match",
      });
    });

    it("returns count-differs for deleted or extra chapters", () => {
      const tpl3 = [ch("t1", 1, "A"), ch("t2", 2, "B"), ch("t3", 3, "C")];
      const cmp2 = [ch("c1", 1, "A"), ch("c3", 3, "C")];
      expect(matchChapters(tpl3, cmp2)).toEqual({ ok: false, reason: "count-differs" });

      const tpl2 = [ch("t1", 1, "A"), ch("t2", 2, "B")];
      const cmp3 = [ch("c1", 1, "A"), ch("c2", 2, "B"), ch("c3", 3, "X")];
      expect(matchChapters(tpl2, cmp3)).toEqual({ ok: false, reason: "count-differs" });
    });

    it("returns duplicate-key when either list has duplicate (order, normalizedTitle)", () => {
      const dupTpl = [ch("t1", 1, "A"), ch("t2", 1, " A ")];
      const cmp = [ch("c1", 1, "A")];
      expect(matchChapters(dupTpl, cmp)).toEqual({ ok: false, reason: "duplicate-key" });

      const tpl = [ch("t1", 1, "A")];
      const dupCmp = [ch("c1", 1, "A"), ch("c2", 1, "A")];
      expect(matchChapters(tpl, dupCmp)).toEqual({ ok: false, reason: "duplicate-key" });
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
