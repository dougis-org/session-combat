import fs from "fs";

/** Entries under app/ as relative POSIX paths (files and directories). */
export function listAppEntries(): string[] {
  return fs.globSync("**/*", { cwd: "app" }).map((p) => p.split("\\").join("/"));
}

/**
 * Route templates from `page.tsx` entries: `(group)` segments dropped,
 * `[x]` -> `*`, `[...x]` / `[[...x]]` -> `**`. Throws on `@slot` directories.
 */
export function enumerateAppRoutes(entries: string[]): string[] {
  const slot = entries.find((e) => e.split("/").some((s) => s.startsWith("@")));
  if (slot) {
    const parts = slot.split("/");
    const dir = parts.slice(0, parts.findIndex((s) => s.startsWith("@")) + 1).join("/");
    throw new Error(`Unsupported app directory "app/${dir}": parallel-route slots are not supported`);
  }
  const routes = new Set<string>();
  for (const entry of entries) {
    const segs = entry.split("/");
    if (segs[segs.length - 1] !== "page.tsx") continue;
    const kept = segs
      .slice(0, -1)
      .filter((s) => !/^\(.*\)$/.test(s))
      .map((s) => (/^\[\[?\.\.\..+\]\]?$/.test(s) ? "**" : /^\[.+\]$/.test(s) ? "*" : s));
    routes.add("/" + kept.join("/"));
  }
  return [...routes].sort();
}
