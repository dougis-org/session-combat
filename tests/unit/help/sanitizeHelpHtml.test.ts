import { sanitizeHelpNodes } from "@/lib/components/help/sanitizeHelpHtml";

function sanitizeHelpHtml(html: string): string {
  const host = document.createElement("div");
  host.replaceChildren(...sanitizeHelpNodes(html));
  return host.innerHTML;
}

describe("sanitizeHelpHtml", () => {
  it("removes script, iframe and style elements with their content", () => {
    const out = sanitizeHelpHtml('<p>a</p><script>alert(1)</script><iframe src="x"></iframe><style>p{}</style>');
    expect(out).toBe("<p>a</p>");
  });

  it("strips event-handler and unknown attributes and non-allowlisted tags", () => {
    const out = sanitizeHelpHtml('<p onclick="x()" style="color:red">hi</p><img src="x" onerror="alert(1)"><b>bold</b>');
    expect(out).toBe("<p>hi</p>bold");
  });

  it("drops javascript:, data: and vbscript: hrefs but keeps the link text", () => {
    for (const href of ["javascript:alert(1)", " JaVaScRiPt:alert(1)", "data:text/html,x", "vbscript:x", "//evil.com", "/help/../admin"]) {
      const out = sanitizeHelpHtml('<a href="' + href + '">t</a>');
      expect(out).toBe("<a>t</a>");
    }
  });

  it("keeps valid headings, anchors, internal and https links", () => {
    const out = sanitizeHelpHtml(
      '<h2 id="concentration">Concentration</h2><p><a href="#concentration">a</a> <a href="/help/dm/x">b</a> <a href="https://e.com">c</a> <a href="mailto:a@b.c">d</a></p>',
    );
    expect(out).toContain('<h2 id="concentration">Concentration</h2>');
    expect(out).toContain('href="#concentration"');
    expect(out).toContain('href="/help/dm/x"');
    expect(out).toContain('href="https://e.com" rel="noopener noreferrer"');
    expect(out).toContain('href="mailto:a@b.c"');
  });

  it("rejects unsafe ids and classes but keeps callout asides", () => {
    expect(sanitizeHelpHtml('<h2 id="x y&quot;onload">t</h2>')).toBe("<h2>t</h2>");
    expect(sanitizeHelpHtml('<aside class="help-callout help-callout-tip"><p>x</p></aside>')).toContain('class="help-callout help-callout-tip"');
    expect(sanitizeHelpHtml('<aside class="evil"><p>x</p></aside>')).toBe("<aside><p>x</p></aside>");
  });
});
