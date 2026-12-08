/**
 * @jest-environment node
 */
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { readBundleFile } from "@/lib/adventures/bundle";

const root = process.cwd();
const ignored = (p: string) =>
  spawnSync("git", ["check-ignore", "-q", p], { cwd: root }).status === 0;

describe("repo hygiene", () => {
  it("HYG-1: real bundles are gitignored", () => {
    expect(ignored("content/adventures/foo/adventure.json")).toBe(true);
    expect(ignored("content/adventures/foo/notes.md")).toBe(true);
  });

  it("HYG-2: README and the example bundle are not ignored", () => {
    expect(ignored("content/adventures/README.md")).toBe(false);
    expect(ignored("content/adventures/example-adventure/adventure.json")).toBe(false);
  });

  it("HYG-3: example bundle validates with the documented shape", async () => {
    const r = await readBundleFile(
      path.join(root, "content/adventures/example-adventure/adventure.json"),
    );
    if (!r.ok) throw new Error(r.errors.join("; "));
    const b = r.bundle;
    expect(b.chapters).toHaveLength(2);
    expect(b.monsters).toHaveLength(1);
    expect(b.encounters).toHaveLength(1);
    expect(b.encounters[0].monsters.filter((m) => m.library !== undefined)).toHaveLength(1);
  });

  it("example bundle validates via the CLI --validate-only", () => {
    const out = execFileSync(
      "npx",
      ["tsx", "lib/scripts/importAdventure.ts", "content/adventures/example-adventure", "--validate-only"],
      { cwd: root, env: { ...process.env, MONGODB_URI: "", MONGODB_DB: "" }, encoding: "utf8" },
    );
    expect(out).toMatch(/Bundle is valid/);
  });
});
