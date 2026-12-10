/** @jest-environment node */
import fs from "fs";
import path from "path";
import { HELP_TOPIC_IDS, findTopicDrift } from "@/lib/help/topics";

function slugsOnDisk(dir: string, base = dir): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) return slugsOnDisk(abs, base);
      if (!e.name.endsWith(".md")) return [];
      return [path.relative(base, abs).split(path.sep).join("/").replace(/\.md$/, "")];
    })
    .sort();
}

describe("HELP_TOPIC_IDS", () => {
  it("T12: matches slugs on disk", () => {
    const onDisk = slugsOnDisk(path.join(process.cwd(), "content/help"));
    expect([...HELP_TOPIC_IDS].sort()).toEqual(onDisk);
  });

  it("T12: drift detection names the missing slug", () => {
    expect(findTopicDrift(["a/b"], ["a/b", "c/new-article"])).toEqual({
      missing: ["c/new-article"],
      extra: [],
    });
    expect(findTopicDrift(["a/b", "x/gone"], ["a/b"])).toEqual({
      missing: [],
      extra: ["x/gone"],
    });
  });
});
