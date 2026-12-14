import {
  addSection,
  generateSectionId,
  moveSection,
  removeSection,
  updateSection,
} from "@/lib/utils/guideSectionEdits";
import type { ChapterSection } from "@/lib/types";

const text = (id: string): ChapterSection => ({ id, kind: "dm-notes", text: id });
const map = (id: string): ChapterSection => ({
  id,
  kind: "dm-notes",
  title: "Map",
  text: "m",
  imageUrl: `/img/${id}.png`,
});

describe("guideSectionEdits", () => {
  it("T1 addSection appends without mutating input", () => {
    const input = [text("a")];
    const result = addSection(input, text("b"));
    expect(result.map((s) => s.id)).toEqual(["a", "b"]);
    expect(input).toHaveLength(1);
    expect(result).not.toBe(input);
  });

  describe("generateSectionId", () => {
    it("T2 returns non-empty ids", () => {
      const id = generateSectionId([]);
      expect(id.length).toBeGreaterThan(0);
    });

    it("T2 is unique against existing ids, including forced collision", () => {
      const spy = jest
        .spyOn(globalThis.crypto, "randomUUID")
        .mockReturnValueOnce("11111111-1111-1111-1111-111111111111")
        .mockReturnValueOnce("22222222-2222-2222-2222-222222222222");
      const id = generateSectionId([text("section-11111111-1111-1111-1111-111111111111")]);
      expect(id).toBe("section-22222222-2222-2222-2222-222222222222");
      spy.mockRestore();
    });

    it("T2 falls back when crypto.randomUUID is unavailable", () => {
      const original = globalThis.crypto.randomUUID;
      Object.defineProperty(globalThis.crypto, "randomUUID", { value: undefined, configurable: true });
      try {
        const a = generateSectionId([]);
        expect(a.startsWith("section-")).toBe(true);
        expect(generateSectionId([text(a)])).not.toBe(a);
      } finally {
        Object.defineProperty(globalThis.crypto, "randomUUID", { value: original, configurable: true });
      }
    });
  });

  it("T3 updateSection changes only the target and preserves id and imageUrl", () => {
    const input = [text("a"), map("m1")];
    const result = updateSection(input, "m1", { title: "New", text: "t2" });
    expect(result[0]).toBe(input[0]);
    expect(result[1]).toEqual({ ...input[1], title: "New", text: "t2" });
    expect(result[1].imageUrl).toBe("/img/m1.png");
    expect(result[1].id).toBe("m1");
    expect(input[1].title).toBe("Map");
  });

  it("T4 removeSection drops only the target; last yields []", () => {
    const input = [text("a"), text("b")];
    expect(removeSection(input, "a").map((s) => s.id)).toEqual(["b"]);
    expect(removeSection([text("a")], "a")).toEqual([]);
    expect(input).toHaveLength(2);
  });

  describe("T5 moveSection", () => {
    it("swaps with the adjacent text section", () => {
      const input = [text("a"), text("b"), text("c")];
      expect(moveSection(input, "c", "up").map((s) => s.id)).toEqual(["a", "c", "b"]);
      expect(moveSection(input, "a", "down").map((s) => s.id)).toEqual(["b", "a", "c"]);
    });

    it("leaves map sections in place and skips over them", () => {
      const input = [text("a"), map("m1"), text("b"), map("m2"), text("c")];
      const result = moveSection(input, "c", "up");
      expect(result.map((s) => s.id)).toEqual(["a", "m1", "c", "m2", "b"]);
    });

    it("is a no-op at boundaries and for unknown/map ids", () => {
      const input = [text("a"), map("m1"), text("b")];
      expect(moveSection(input, "a", "up")).toEqual(input);
      expect(moveSection(input, "b", "down")).toEqual(input);
      expect(moveSection(input, "zzz", "up")).toEqual(input);
      expect(moveSection(input, "m1", "down")).toEqual(input);
    });
  });
});
