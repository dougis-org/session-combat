/** @jest-environment node */
import {
  HelpAnchorSchema,
  HelpArticleMetaSchema,
} from "@/lib/help/schema";

const valid = {
  slug: "dm/quickstart",
  title: "Quickstart",
  summary: "How to start a session quickly.",
  roles: ["dm"],
  kind: "workflow",
  order: 1,
};

describe("HelpArticleMetaSchema", () => {
  it("T1: accepts full meta and applies defaults", () => {
    const parsed = HelpArticleMetaSchema.parse(valid);
    expect(parsed.routes).toEqual([]);
    expect(parsed.keywords).toEqual([]);
    expect(parsed.related).toEqual([]);
    expect(parsed.anchors).toBeUndefined();
  });

  it("T1: accepts anchors and lastVerifiedAgainst", () => {
    const parsed = HelpArticleMetaSchema.parse({
      ...valid,
      anchors: { concentration: { title: "Concentration", tip: "Hold it." } },
      lastVerifiedAgainst: "abc123",
    });
    expect(parsed.anchors?.concentration.tip).toBe("Hold it.");
  });

  it.each([
    ["empty roles", { roles: [] }, "roles"],
    ["bogus kind", { kind: "bogus" }, "kind"],
    ["uppercase slug", { slug: "DM/Quick" }, "slug"],
    ["trailing slash slug", { slug: "dm/" }, "slug"],
    ["short title", { title: "ab" }, "title"],
    ["long title", { title: "x".repeat(91) }, "title"],
    ["short summary", { summary: "too short" }, "summary"],
    ["long summary", { summary: "x".repeat(201) }, "summary"],
    ["negative order", { order: -1 }, "order"],
    ["fractional order", { order: 1.5 }, "order"],
    ["bad role", { roles: ["wizard"] }, "roles"],
  ])("T2: rejects %s", (_name, patch, field) => {
    const res = HelpArticleMetaSchema.safeParse({ ...valid, ...patch });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error.issues.some((i) => i.path[0] === field)).toBe(true);
    }
  });

  it("T2: rejects anchor tip over 260 chars", () => {
    expect(
      HelpAnchorSchema.safeParse({ title: "T", tip: "x".repeat(261) }).success,
    ).toBe(false);
    expect(
      HelpAnchorSchema.safeParse({ title: "T", tip: "x".repeat(260) }).success,
    ).toBe(true);
  });
});
