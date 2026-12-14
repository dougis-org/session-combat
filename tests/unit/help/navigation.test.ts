import {
  filterByRole,
  getRelatedArticles,
  getWorkflowNeighbors,
  groupByKind,
  isPublic,
  type HelpNavItem,
} from "@/lib/help/navigation";

const item = (
  slug: string,
  over: Partial<HelpNavItem> = {},
): HelpNavItem => ({
  slug,
  title: slug,
  summary: "A summary that is long enough.",
  roles: ["shared"],
  kind: "reference",
  order: 0,
  related: [],
  ...over,
});
const slugs = (xs: { slug: string }[]) => xs.map((x) => x.slug);

describe("groupByKind", () => {
  it("T1/T2 orders kinds, sorts items, omits empty kinds", () => {
    const groups = groupByKind([
      item("t/one", { kind: "troubleshooting" }),
      item("q/b", { kind: "quick-ref", order: 1 }),
      item("q/a", { kind: "quick-ref", order: 1 }),
      item("q/c", { kind: "quick-ref", order: 0 }),
      item("r/one"),
    ]);
    expect(groups.map((g) => g.label)).toEqual([
      "Feature Reference",
      "Quick Reference",
      "Troubleshooting",
    ]);
    expect(slugs(groups[1].items)).toEqual(["q/c", "q/a", "q/b"]);
    expect(groupByKind([])).toEqual([]);
  });
});

describe("filterByRole / isPublic", () => {
  const items = [
    item("dm/x", { roles: ["dm"] }),
    item("pl/x", { roles: ["player"] }),
    item("sh/x"),
  ];

  it("T3 filters by role; shared always matches; all keeps everything", () => {
    expect(slugs(filterByRole(items, "player"))).toEqual(["pl/x", "sh/x"]);
    expect(slugs(filterByRole(items, "dm"))).toEqual(["dm/x", "sh/x"]);
    expect(filterByRole(items, "all")).toHaveLength(3);
  });

  it("T38 hides admin-only, keeps mixed-role", () => {
    expect(isPublic(item("a", { roles: ["admin"] }))).toBe(false);
    expect(isPublic(item("b", { roles: ["dm", "admin"] }))).toBe(true);
  });
});

describe("getWorkflowNeighbors", () => {
  const wf = (slug: string, order: number) =>
    item(slug, { kind: "workflow", order });
  const items = [
    wf("dm/c", 3),
    wf("dm/a", 1),
    wf("dm/b", 2),
    wf("player/a", 0),
    item("dm/ref", { order: 2 }),
  ];

  it("T4 returns neighbors within the same top-level segment only", () => {
    const mid = getWorkflowNeighbors(items, "dm/b");
    expect([mid.prev?.slug, mid.next?.slug]).toEqual(["dm/a", "dm/c"]);
    expect(getWorkflowNeighbors(items, "dm/a").prev).toBeUndefined();
    expect(getWorkflowNeighbors(items, "dm/c").next).toBeUndefined();
    expect(getWorkflowNeighbors(items, "player/a")).toEqual({});
    expect(getWorkflowNeighbors(items, "dm/ref")).toEqual({});
    expect(getWorkflowNeighbors(items, "nope")).toEqual({});
  });
});

describe("getRelatedArticles", () => {
  it("T5 drops unknown and admin-only slugs, preserves order", () => {
    const items = [item("a"), item("b"), item("c", { roles: ["admin"] })];
    const article = item("x", { related: ["b", "ghost", "c", "a"] });
    expect(slugs(getRelatedArticles(items, article))).toEqual(["b", "a"]);
  });
});
