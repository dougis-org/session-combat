/** @jest-environment node */
import fs from "fs";
import path from "path";
import { createHelpSearch } from "@/lib/help/search";
import type { HelpSearchEntry } from "@/lib/help/types";
import { clearHelpRegistryCache, getSearchIndex } from "@/lib/help/registry";
import { articleSource, makeContentRoot } from "./helpers";

const entry = (p: Partial<HelpSearchEntry> & { slug: string }): HelpSearchEntry => ({
  title: "Untitled",
  summary: "Nothing relevant here at all.",
  headings: [],
  keywords: [],
  roles: ["shared"],
  routes: [],
  ...p,
});

beforeEach(() => clearHelpRegistryCache());

describe("getSearchIndex", () => {
  const root = makeContentRoot({
    "dm/a.md": articleSource({ slug: "dm/a", roles: ["dm"] }, "## Head\n\nSECRET BODY\n"),
  });

  it("T13: entries have exactly seven fields and no body", () => {
    const idx = getSearchIndex(root);
    expect(Object.keys(idx[0]).sort()).toEqual(
      ["headings", "keywords", "roles", "routes", "slug", "summary", "title"],
    );
    expect(JSON.stringify(idx)).not.toContain("SECRET BODY");
    expect(idx[0].headings).toEqual(["Head"]);
  });

  it("T17: starter index is under 50 KB", () => {
    const real = getSearchIndex();
    expect(JSON.stringify(real).length).toBeLessThan(50 * 1024);
  });
});

describe("search module", () => {
  it("T14: imports only fuse.js and local types", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "lib/help/search.ts"), "utf8");
    const specs = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
    for (const s of specs) {
      expect(["fuse.js", "./types"]).toContain(s);
    }
    expect(specs).toContain("fuse.js");
  });

  it("T15: title match outranks summary-only match", () => {
    const search = createHelpSearch([
      entry({ slug: "a", title: "Other thing", summary: "Explains concentration rules." }),
      entry({ slug: "b", title: "Concentration" }),
    ]);
    expect(search("concentration", "all").map((e) => e.slug)[0]).toBe("b");
  });

  it("T16: role filter; shared matches every role", () => {
    const search = createHelpSearch([
      entry({ slug: "dm1", title: "Initiative", roles: ["dm"] }),
      entry({ slug: "pl1", title: "Initiative", roles: ["player"] }),
      entry({ slug: "sh1", title: "Initiative", roles: ["shared"] }),
    ]);
    expect(search("initiative", "player").map((e) => e.slug).sort()).toEqual(["pl1", "sh1"]);
    expect(search("initiative", "dm").map((e) => e.slug).sort()).toEqual(["dm1", "sh1"]);
    expect(search("initiative", "all")).toHaveLength(3);
  });

  it("returns empty for blank queries", () => {
    expect(createHelpSearch([entry({ slug: "a" })])("  ", "all")).toEqual([]);
  });
});
