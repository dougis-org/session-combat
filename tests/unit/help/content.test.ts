/** @jest-environment node */
import { clearHelpRegistryCache, getAllArticles, getSearchIndex } from "@/lib/help/registry";
import { createHelpSearch } from "@/lib/help/search";

beforeEach(() => clearHelpRegistryCache());

describe("starter content", () => {
  it("T18: loads, validates, renders and is searchable end-to-end", () => {
    const articles = getAllArticles();
    const a = articles.find((x) => x.slug === "shared/help-system-overview");
    expect(a).toBeDefined();
    expect(a!.html).toContain("<table>");
    expect(a!.html).toContain("<kbd>");
    expect(a!.html).toContain("help-callout-");
    expect(a!.html).toMatch(/<h2 id="[^"]+">/);
    expect(a!.html).toContain('href="/help/');
    const hits = createHelpSearch(getSearchIndex())("help system", "player");
    expect(hits.map((h) => h.slug)).toContain("shared/help-system-overview");
  });
});
