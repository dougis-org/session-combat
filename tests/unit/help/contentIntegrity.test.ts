import { getAllArticles } from "@/lib/help/registry";
import { enumerateAppRoutes, listAppEntries } from "./appRoutes";
import {
  checkFrontmatter,
  checkInternalLinks,
  checkRelated,
  checkRoutes,
  checkUniqueness,
  checkVoice,
  formatViolations,
  toParsed,
  type RawArticle,
} from "./integrityRules";

const valid = (over: Record<string, unknown> = {}) => ({
  slug: "dm/quickstart",
  title: "DM Quickstart",
  summary: "Get a combat running in minutes.",
  roles: ["dm"],
  kind: "workflow",
  order: 1,
  ...over,
});

const raw = (
  data: Record<string, unknown>,
  body = "Body.\n",
  file = `content/help/${String(data.slug ?? "x")}.md`,
): RawArticle => ({ file, data, body });

describe("frontmatter rule", () => {
  it("T13 valid article passes", () => {
    expect(checkFrontmatter([raw(valid())])).toEqual([]);
  });

  it("T14 missing summary names file and field", () => {
    const { summary: _s, ...bad } = valid();
    const v = checkFrontmatter([raw(bad, "x", "content/help/dm/quickstart.md")]);
    expect(v).toHaveLength(1);
    expect(v[0].file).toBe("content/help/dm/quickstart.md");
    expect(v[0].value).toBe("summary");
    expect(v[0].message).toContain("content/help/dm/quickstart.md");
    expect(v[0].message).toContain("summary");
  });
});

describe("related and link rules", () => {
  const target = raw(
    valid({ slug: "dm/quickstart", anchors: { "hp-shortcuts": { title: "HP", tip: "Tip text." } } }),
    "## Real Heading\n\ntext\n",
  );

  it("T15 broken related slug is reported", () => {
    const a = raw(valid({ slug: "dm/other", related: ["dm/missing"] }));
    const v = checkRelated(toParsed([target, a]));
    expect(v).toHaveLength(1);
    expect(v[0].value).toBe("dm/missing");
    expect(v[0].message).toContain("dm/other.md");
  });

  it("related that resolves passes", () => {
    const a = raw(valid({ slug: "dm/other", related: ["dm/quickstart"] }));
    expect(checkRelated(toParsed([target, a]))).toEqual([]);
  });

  it("T16 broken anchor is reported", () => {
    const a = raw(valid({ slug: "dm/other" }), "See [x](/help/dm/quickstart#nope).\n");
    const v = checkInternalLinks(toParsed([target, a]));
    expect(v).toHaveLength(1);
    expect(v[0].value).toBe("/help/dm/quickstart#nope");
  });

  it("unknown slug in body link is reported", () => {
    const a = raw(valid({ slug: "dm/other" }), "See [x](/help/dm/ghost).\n");
    const v = checkInternalLinks(toParsed([target, a]));
    expect(v.map((x) => x.value)).toEqual(["/help/dm/ghost"]);
  });

  it("ignores external URLs and prose that merely contain /help/", () => {
    const a = raw(
      valid({ slug: "dm/other" }),
      "See [x](https://example.com/help/dm/ghost) and /help/dm/ghost in prose.\n",
    );
    expect(checkInternalLinks(toParsed([target, a]))).toEqual([]);
  });

  it("T17 valid slug and heading anchor pass", () => {
    const a = raw(
      valid({ slug: "dm/other" }),
      "See [x](/help/dm/quickstart#real-heading) and [y](/help/dm/quickstart).\n",
    );
    expect(checkInternalLinks(toParsed([target, a]))).toEqual([]);
  });

  it("T29 frontmatter anchors key resolves without a heading", () => {
    const a = raw(valid({ slug: "dm/other" }), "See [x](/help/dm/quickstart#hp-shortcuts).\n");
    expect(checkInternalLinks(toParsed([target, a]))).toEqual([]);
  });
});

describe("route rule", () => {
  const routes = ["/campaigns/*/combat", "/campaigns/*", "/"];

  it("T18 unknown route pattern is reported", () => {
    const a = raw(valid({ routes: ["/campaigns/*/nonexistent"] }));
    const v = checkRoutes(toParsed([a]), routes);
    expect(v).toHaveLength(1);
    expect(v[0].value).toBe("/campaigns/*/nonexistent");
  });

  it("T19 real route passes (against real app/)", () => {
    const a = raw(valid({ routes: ["/campaigns/*/combat"] }));
    expect(
      checkRoutes(toParsed([a]), enumerateAppRoutes(listAppEntries())),
    ).toEqual([]);
  });

  it("T30 unsupported @slot directory throws naming it", () => {
    expect(() =>
      enumerateAppRoutes(["page.tsx", "@modal", "@modal/page.tsx"]),
    ).toThrow("@modal");
  });

  it("enumeration normalizes groups, params and catch-alls", () => {
    expect(
      enumerateAppRoutes([
        "(auth)/login/page.tsx",
        "a/[id]/page.tsx",
        "b/[...rest]/page.tsx",
        "c/[[...rest]]/page.tsx",
        "page.tsx",
        "a/layout.tsx",
      ]),
    ).toEqual(["/", "/a/*", "/b/**", "/c/**", "/login"]);
  });
});

describe("voice rule", () => {
  it("T20 emoji in body is reported", () => {
    const v = checkVoice(toParsed([raw(valid(), "Launch \u{1F680} now.\n")]));
    expect(v).toHaveLength(1);
    expect(v[0].file).toBe("content/help/dm/quickstart.md");
  });

  it("T21 exclamation mark in summary is reported", () => {
    const v = checkVoice(toParsed([raw(valid({ summary: "Get going right now!" }))]));
    expect(v).toHaveLength(1);
    expect(v[0].value).toContain("!");
  });

  it("emoji in anchor tip and title is reported", () => {
    const a = raw(
      valid({
        title: "Fun \u{1F389} title",
        anchors: { x: { title: "T", tip: "Careful!" } },
      }),
    );
    expect(checkVoice(toParsed([a]))).toHaveLength(2);
  });

  it("callout markers are not exclamation marks", () => {
    expect(checkVoice(toParsed([raw(valid(), "> [!TIP]\n> Fine.\n")]))).toEqual([]);
  });

  it("clean copy passes", () => {
    expect(checkVoice(toParsed([raw(valid())]))).toEqual([]);
  });
});

describe("uniqueness rule", () => {
  it("T22 duplicate slug names both files", () => {
    const a = raw(valid(), "x", "content/help/dm/a.md");
    const b = raw(valid({ order: 2 }), "x", "content/help/dm/b.md");
    const v = checkUniqueness(toParsed([a, b]));
    expect(v).toHaveLength(1);
    expect(v[0].message).toContain("content/help/dm/a.md");
    expect(v[0].message).toContain("content/help/dm/b.md");
  });

  it("T23 duplicate order in category is reported", () => {
    const a = raw(valid({ slug: "dm/a", order: 1 }));
    const b = raw(valid({ slug: "dm/b", order: 1 }));
    const v = checkUniqueness(toParsed([a, b]));
    expect(v).toHaveLength(1);
    expect(v[0].message).toContain("dm/a");
    expect(v[0].message).toContain("dm/b");
  });

  it("T24 same order in different categories passes", () => {
    const a = raw(valid({ slug: "dm/a", order: 1 }));
    const b = raw(valid({ slug: "player/b", order: 1 }));
    expect(checkUniqueness(toParsed([a, b]))).toEqual([]);
  });
});

describe("real content/help", () => {
  it("T25 passes every rule (including zero articles)", () => {
    const articles = getAllArticles();
    const rawArticles: RawArticle[] = articles.map((a) => ({
      file: a.filePath,
      data: {
        slug: a.slug, title: a.title, summary: a.summary, roles: a.roles,
        kind: a.kind, routes: a.routes, keywords: a.keywords,
        related: a.related, anchors: a.anchors, order: a.order,
      },
      body: a.body,
    }));
    const parsed = toParsed(rawArticles);
    const violations = [
      ...checkFrontmatter(rawArticles),
      ...checkRelated(parsed),
      ...checkInternalLinks(parsed),
      ...checkRoutes(parsed, enumerateAppRoutes(listAppEntries())),
      ...checkVoice(parsed),
      ...checkUniqueness(parsed),
    ];
    expect(formatViolations(violations)).toBe("");
  });

  it("T26 violation messages include file path and offending value", () => {
    const [v] = checkRelated(
      toParsed([raw(valid({ related: ["dm/gone"] }), "x", "content/help/dm/quickstart.md")]),
    );
    expect(v.message).toContain("content/help/dm/quickstart.md");
    expect(v.message).toContain("dm/gone");
    expect(formatViolations([v])).toContain(v.message);
  });
});
