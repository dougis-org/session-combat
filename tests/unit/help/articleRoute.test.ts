/** @jest-environment node */
import { GET } from "@/app/api/help/articles/[...slug]/route";
import { GET as GET_INDEX } from "@/app/api/help/index/route";
import { getArticleBySlug } from "@/lib/help/registry";
import { renderHelpMarkdown } from "@/lib/help/render";

jest.mock("@/lib/help/registry", () => {
  const actual = jest.requireActual("@/lib/help/registry");
  return { ...actual, getArticleBySlug: jest.fn(), getSearchIndex: jest.fn() };
});

const mockedGet = getArticleBySlug as jest.Mock;
let fixtures: ReturnType<typeof article>[] = [];

const hostile = renderHelpMarkdown(
  [
    "## Concentration",
    "",
    "<script>alert(1)</script>",
    "",
    '<img src="x" onerror="alert(1)">',
    "",
    "[bad](javascript:alert(1))",
    "",
  ].join("\n"),
);

function article(slug: string, html: string, headings = hostile.headings) {
  return { slug, title: `Title ${slug}`, html, headings };
}

function call(slugParts: string[]) {
  return GET(new Request("http://localhost/api/help/articles/x") as never, {
    params: Promise.resolve({ slug: slugParts }),
  });
}

beforeEach(() => {
  fixtures = [
    article("dm/running-combat", "<p>ok</p>", [
      { id: "concentration", text: "Concentration", depth: 2 },
    ]),
    article("dm/hostile", hostile.html),
  ];
  mockedGet.mockImplementation((slug: string) => fixtures.find((a) => a.slug === slug));
});

describe("GET /api/help/articles/[...slug]", () => {
  it("T13: known slug returns 200 with title, html and headings", async () => {
    const res = await call(["dm", "running-combat"]);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.slug).toBe("dm/running-combat");
    expect(body.title).toBe("Title dm/running-combat");
    expect(body.html).toBe("<p>ok</p>");
    expect(body.headings).toEqual([
      { id: "concentration", text: "Concentration", depth: 2 },
    ]);
    expect(Object.keys(body).sort()).toEqual(["headings", "html", "slug", "title"]);
  });

  it.each([
    [["dm", "missing"]],
    [["..%2F..%2Fpackage.json"]],
    [["..", "..", "package.json"]],
    [["dm", "running-combat", "extra"]],
    [["DM", "Running-Combat"]],
    [[""]],
    [[]],
  ])("T14: %j returns 404 with no path detail", async (parts) => {
    const res = await call(parts);
    expect(res.status).toBe(404);
    const text = await res.text();
    expect(text).not.toMatch(/package\.json|\/home|content\/help|ENOENT/);
  });

  it("T14: registry failure returns 404-safe generic 500 without detail", async () => {
    mockedGet.mockImplementation(() => {
      throw new Error("Invalid help frontmatter in /secret/path.md");
    });
    const res = await call(["dm", "running-combat"]);
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain("/secret/path.md");
  });

  it("T28: hostile fixture yields no script, on* attributes or javascript: URLs", async () => {
    const res = await call(["dm", "hostile"]);
    expect(res.status).toBe(200);
    const { html } = await res.json();
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/\son\w+\s*=/i);
    expect(html).not.toMatch(/javascript:/i);
    expect(html).toContain("Concentration");
  });
});

describe("GET /api/help/index", () => {
  it("returns the client-safe search index", async () => {
     
    const registry = require("@/lib/help/registry");
    registry.getSearchIndex.mockReturnValue([{ slug: "a" }]);
    const res = await GET_INDEX();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([{ slug: "a" }]);
  });

  it("returns a generic 500 without leaking the underlying error", async () => {
    const registry = require("@/lib/help/registry");
    registry.getSearchIndex.mockImplementation(() => {
      throw new Error("ENOENT /srv/secret/path");
    });
    const spy = jest.spyOn(console, "error").mockImplementation(() => undefined);
    const res = await GET_INDEX();
    expect(res.status).toBe(500);
    const body = JSON.stringify(await res.json());
    expect(body).toBe('{"error":"Internal error"}');
    expect(body).not.toContain("secret");
    spy.mockRestore();
  });
});
