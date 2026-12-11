import {
  filterByRole,
  getRelatedArticles,
  getWorkflowNeighbors,
  groupByKind,
  isPublic,
  KIND_LABELS,
  type HelpNavItem,
} from "@/lib/help/navigation";

function item(over: Partial<HelpNavItem> & { slug: string }): HelpNavItem {
  return {
    title: over.slug,
    summary: "A summary that is long enough.",
    roles: ["shared"],
    kind: "reference",
    order: 0,
    related: [],
    ...over,
  };
}

describe("groupByKind", () => {
  it("T1 returns kinds in fixed order with items sorted by order then slug", () => {
    const groups = groupByKind([
      item({ slug: "t/one", kind: "troubleshooting" }),
      item({ slug: "q/b", kind: "quick-ref", order: 1 }),
      item({ slug: "q/a", kind: "quick-ref", order: 1 }),
      item({ slug: "q/c", kind: "quick-ref", order: 0 }),
      item({ slug: "w/one", kind: "workflow" }),
      item({ slug: "r/one", kind: "reference" }),
    ]);
    expect(groups.map((g) => g.kind)).toEqual([
      "workflow",
      "reference",
      "quick-ref",
      "troubleshooting",
    ]);
    expect(groups.map((g) => g.label)).toEqual([
      "Workflows",
      "Feature Reference",
      "Quick Reference",
      "Troubleshooting",
    ]);
    expect(groups[2].items.map((i) => i.slug)).toEqual(["q/c", "q/a", "q/b"]);
  });

  it("T2 omits kinds with no articles", () => {
    const groups = groupByKind([item({ slug: "r/one", kind: "reference" })]);
    expect(groups.map((g) => g.kind)).toEqual(["reference"]);
    expect(groupByKind([])).toEqual([]);
  });

  it("exposes a label for every kind", () => {
    expect(Object.keys(KIND_LABELS).sort()).toEqual(
      ["quick-ref", "reference", "troubleshooting", "workflow"],
    );
  });
});

describe("filterByRole", () => {
  const items = [
    item({ slug: "dm/x", roles: ["dm"] }),
    item({ slug: "pl/x", roles: ["player"] }),
    item({ slug: "sh/x", roles: ["shared"] }),
  ];

  it("T3 keeps matching and shared, drops others", () => {
    expect(filterByRole(items, "player").map((i) => i.slug)).toEqual([
      "pl/x",
      "sh/x",
    ]);
    expect(filterByRole(items, "dm").map((i) => i.slug)).toEqual([
      "dm/x",
      "sh/x",
    ]);
  });

  it("T3 'all' keeps everything", () => {
    expect(filterByRole(items, "all")).toHaveLength(3);
  });
});

describe("isPublic", () => {
  it("T38 hides admin-only, keeps mixed-role", () => {
    expect(isPublic(item({ slug: "a", roles: ["admin"] }))).toBe(false);
    expect(isPublic(item({ slug: "b", roles: ["dm", "admin"] }))).toBe(true);
    expect(isPublic(item({ slug: "c", roles: ["shared"] }))).toBe(true);
  });
});

describe("getWorkflowNeighbors", () => {
  const items = [
    item({ slug: "dm/c", kind: "workflow", order: 3 }),
    item({ slug: "dm/a", kind: "workflow", order: 1 }),
    item({ slug: "dm/b", kind: "workflow", order: 2 }),
    item({ slug: "player/a", kind: "workflow", order: 0 }),
    item({ slug: "dm/ref", kind: "reference", order: 2 }),
  ];

  it("T4 returns prev/next within same top-level segment", () => {
    const n = getWorkflowNeighbors(items, "dm/b");
    expect(n.prev?.slug).toBe("dm/a");
    expect(n.next?.slug).toBe("dm/c");
  });

  it("T4 has no prev at start and no next at end", () => {
    expect(getWorkflowNeighbors(items, "dm/a").prev).toBeUndefined();
    expect(getWorkflowNeighbors(items, "dm/c").next).toBeUndefined();
  });

  it("T4 non-workflow or unknown articles have none", () => {
    expect(getWorkflowNeighbors(items, "dm/ref")).toEqual({});
    expect(getWorkflowNeighbors(items, "nope")).toEqual({});
  });

  it("does not cross top-level segments", () => {
    expect(getWorkflowNeighbors(items, "player/a")).toEqual({});
  });
});

describe("getRelatedArticles", () => {
  it("T5 drops unknown slugs and preserves order", () => {
    const items = [
      item({ slug: "a" }),
      item({ slug: "b" }),
      item({ slug: "c" }),
    ];
    const article = item({ slug: "x", related: ["c", "ghost", "a"] });
    expect(getRelatedArticles(items, article).map((i) => i.slug)).toEqual([
      "c",
      "a",
    ]);
  });

  it("excludes admin-only related articles", () => {
    const items = [item({ slug: "a", roles: ["admin"] }), item({ slug: "b" })];
    const article = item({ slug: "x", related: ["a", "b"] });
    expect(getRelatedArticles(items, article).map((i) => i.slug)).toEqual([
      "b",
    ]);
  });
});
