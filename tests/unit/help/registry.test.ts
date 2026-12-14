/** @jest-environment node */
import fs from "fs";
import {
  clearHelpRegistryCache,
  getAllArticles,
  getAnchorSummary,
  getArticleBySlug,
  getArticlesByRole,
} from "@/lib/help/registry";
import { articleSource, makeContentRoot } from "./helpers";

beforeEach(() => clearHelpRegistryCache());
afterEach(() => jest.restoreAllMocks());

describe("registry", () => {
  it("T4: loads an article from a content root with defaults", () => {
    const root = makeContentRoot({
      "dm/quickstart.md": articleSource(
        { slug: "dm/quickstart", roles: ["dm"] },
        "## Hello\n\nText.\n",
      ),
    });
    const a = getArticleBySlug("dm/quickstart", root);
    expect(a?.title).toBe("Fixture Title");
    expect(a?.routes).toEqual([]);
    expect(a?.related).toEqual([]);
    expect(a?.html).toContain('<h2 id="hello">');
    expect(a?.headings).toEqual([{ id: "hello", text: "Hello", depth: 2 }]);
    expect(getArticleBySlug("nope", root)).toBeUndefined();
  });

  it("T3: invalid frontmatter error names file path and fields", () => {
    const root = makeContentRoot({
      "dm/bad.md": articleSource({
        slug: "dm/bad",
        roles: [],
        kind: "bogus",
      }),
    });
    expect(() => getAllArticles(root)).toThrow(/dm[\\/]bad\.md/);
    expect(() => getAllArticles(root)).toThrow(/roles/);
    expect(() => getAllArticles(root)).toThrow(/kind/);
  });

  it("T5: slug must match relative path", () => {
    const root = makeContentRoot({
      "dm/quickstart.md": articleSource({ slug: "player/quickstart" }),
    });
    expect(() => getAllArticles(root)).toThrow(
      /dm\/quickstart.*player\/quickstart|player\/quickstart.*dm\/quickstart/,
    );
  });

  it("T6: unknown related slug throws", () => {
    const root = makeContentRoot({
      "dm/a.md": articleSource({ slug: "dm/a", related: ["dm/missing"] }),
    });
    expect(() => getAllArticles(root)).toThrow(/dm\/a/);
    expect(() => getAllArticles(root)).toThrow(/dm\/missing/);
  });

  it("T6: duplicate slugs throw naming both paths", () => {
    // Two files cannot share a path-derived slug without a mismatch, so a
    // case-folded second file with the same declared slug exercises the check.
    const root = makeContentRoot({
      "dm/quickstart.md": articleSource({ slug: "dm/quickstart" }),
      "dm/quickstart.markdown.md": articleSource({ slug: "dm/quickstart" }),
    });
    expect(() => getAllArticles(root)).toThrow(/duplicate/i);
    expect(() => getAllArticles(root)).toThrow(/dm\/quickstart/);
    expect(() => getAllArticles(root)).toThrow(/quickstart\.markdown\.md/);
  });

  it("T7: role filtering and ordering", () => {
    const root = makeContentRoot({
      "dm/b.md": articleSource({ slug: "dm/b", roles: ["dm"], order: 2 }),
      "dm/a.md": articleSource({ slug: "dm/a", roles: ["dm"], order: 2 }),
      "player/p.md": articleSource({ slug: "player/p", roles: ["player"], order: 1 }),
      "shared/s.md": articleSource({ slug: "shared/s", roles: ["shared"], order: 0 }),
    });
    expect(getAllArticles(root).map((a) => a.slug)).toEqual([
      "shared/s",
      "player/p",
      "dm/a",
      "dm/b",
    ]);
    expect(getArticlesByRole("player", root).map((a) => a.slug)).toEqual([
      "shared/s",
      "player/p",
    ]);
  });

  it("T8: anchor summary", () => {
    const root = makeContentRoot({
      "dm/a.md": articleSource({
        slug: "dm/a",
        anchors: { concentration: { title: "Concentration", tip: "Hold it." } },
      }),
    });
    expect(getAnchorSummary("dm/a", "concentration", root)).toEqual({
      title: "Concentration",
      tip: "Hold it.",
    });
    expect(getAnchorSummary("dm/a", "unknown", root)).toBeUndefined();
    expect(getAnchorSummary("dm/zzz", "concentration", root)).toBeUndefined();
  });

  it("ignores files whose real path escapes the content root", () => {
    const outside = makeContentRoot({
      "secret.md": articleSource({ slug: "dm/leak" }),
    });
    const root = makeContentRoot({
      "dm/a.md": articleSource({ slug: "dm/a" }),
    });
    // nosemgrep: detect-non-literal-fs-filename -- both paths are fresh mkdtemp fixtures created by this test
    fs.symlinkSync(`${outside}/secret.md`, `${root}/dm/leak.md`);
    expect(getAllArticles(root).map((a) => a.slug)).toEqual(["dm/a"]);
  });

  it("T19: load is cached per root", () => {
    const root = makeContentRoot({
      "dm/a.md": articleSource({ slug: "dm/a" }),
    });
    const spy = jest.spyOn(fs, "globSync");
    const first = getAllArticles(root);
    const calls = spy.mock.calls.length;
    expect(calls).toBeGreaterThan(0);
    const second = getAllArticles(root);
    expect(spy.mock.calls.length).toBe(calls);
    expect(second.map((a) => a.slug)).toEqual(first.map((a) => a.slug));
  });

  it("sanitizes malicious markup before it reaches article.html", () => {
    const root = makeContentRoot({
      "dm/evil.md": articleSource(
        { slug: "dm/evil", roles: ["dm"] },
        '<script>alert(1)</script>\n\n<img src=x onerror="alert(2)">\n\n[x](javascript:alert(3))\n\n<p style="position:fixed" onclick="alert(4)">hi</p>\n',
      ),
    });
    const html = getArticleBySlug("dm/evil", root)?.html ?? "";
    expect(html).not.toMatch(/<script|<img|onerror|onclick|javascript:|style=/i);
  });
});
