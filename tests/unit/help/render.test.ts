/** @jest-environment node */
import { helpSanitizeSchema, renderHelpMarkdown } from "@/lib/help/render";

describe("renderHelpMarkdown", () => {
  it("T9: strips script elements and javascript: hrefs", () => {
    const { html } = renderHelpMarkdown(
      "<script>alert(1)</script>\n\n[x](javascript:alert(1))\n",
    );
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/javascript:/i);
    expect(html).toContain("x");
  });

  it("T20: removes non-help internal and data: hrefs, keeps https", () => {
    const { html } = renderHelpMarkdown(
      "[x](/campaigns) [y](data:text/html,x) [z](https://example.com) [w](//evil.test)",
    );
    expect(html).not.toContain('href="/campaigns"');
    expect(html).not.toContain("data:");
    expect(html).not.toContain("//evil.test");
    expect(html).toContain('href="https://example.com"');
    for (const text of [">x<", ">y<", ">z<", ">w<"]) {
      expect(html).toContain(text);
    }
  });

  it("T10: renders headings with ids, tables, kbd, callouts, help links", () => {
    const md = [
      "## Getting Started",
      "",
      "| A | B |",
      "| - | - |",
      "| 1 | 2 |",
      "",
      "Press <kbd>Enter</kbd> now.",
      "",
      "> [!WARNING]",
      "> Careful here.",
      "",
      "[Combat](/help/dm/combat) and [top](#getting-started)",
      "",
      "## Getting Started",
    ].join("\n");
    const { html, headings } = renderHelpMarkdown(md);
    expect(html).toContain('<h2 id="getting-started">');
    expect(html).toContain('<h2 id="getting-started-1">');
    expect(html).toContain("<table>");
    expect(html).toContain("<kbd>Enter</kbd>");
    expect(html).toContain("help-callout-warning");
    expect(html).toContain("<aside");
    expect(html).not.toContain("[!WARNING]");
    expect(html).toContain("Careful here.");
    expect(html).toContain('href="/help/dm/combat"');
    expect(html).toContain('href="#getting-started"');
    expect(headings).toEqual([
      { id: "getting-started", text: "Getting Started", depth: 2 },
      { id: "getting-started-1", text: "Getting Started", depth: 2 },
    ]);
  });

  it("does not let raw html inject attributes or other tags", () => {
    const { html } = renderHelpMarkdown(
      '<img src=x onerror="alert(1)">\n\n<iframe src="x"></iframe>\n\nok',
    );
    expect(html).not.toMatch(/<img|<iframe|onerror/i);
  });
});

describe("helpSanitizeSchema", () => {
  it("T11: is a restrictive allowlist", () => {
    const tags = [...(helpSanitizeSchema.tagNames ?? [])].sort();
    for (const banned of ["script", "style", "iframe", "img", "object"]) {
      expect(tags).not.toContain(banned);
    }
    for (const attrs of Object.values(helpSanitizeSchema.attributes ?? {})) {
      for (const a of attrs) {
        const name = Array.isArray(a) ? a[0] : a;
        expect(String(name)).not.toMatch(/^on/i);
      }
    }
    expect(tags).toMatchInlineSnapshot(`
[
  "a",
  "blockquote",
  "br",
  "code",
  "del",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "kbd",
  "li",
  "ol",
  "p",
  "pre",
  "strong",
  "table",
  "tbody",
  "td",
  "th",
  "thead",
  "tr",
  "ul",
]
`);
    expect(helpSanitizeSchema.attributes).toMatchInlineSnapshot(`
{
  "a": [
    "href",
  ],
  "td": [
    "align",
  ],
  "th": [
    "align",
  ],
}
`);
  });
});
