import Fuse from "fuse.js";
import type { HelpSearchEntry, HelpSearchRole } from "./types";

export function createHelpSearch(index: HelpSearchEntry[]) {
  const fuse = new Fuse(index, {
    keys: [
      { name: "title", weight: 0.4 },
      { name: "headings", weight: 0.25 },
      { name: "keywords", weight: 0.2 },
      { name: "summary", weight: 0.15 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    includeScore: true,
  });

  return function search(
    query: string,
    role: HelpSearchRole = "all",
  ): HelpSearchEntry[] {
    const q = query.trim();
    if (!q) return [];
    return fuse
      .search(q)
      .map((r) => r.item)
      .filter(
        (e) =>
          role === "all" || e.roles.includes(role) || e.roles.includes("shared"),
      );
  };
}
