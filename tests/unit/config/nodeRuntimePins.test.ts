import * as fs from "fs";
import * as path from "path";

const root = path.resolve(__dirname, "../../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

const workflowVersions = [
  ...read(".github/workflows/build-test.yml").matchAll(/node-version:\s*['"]?([^'"\s]+)['"]?/g),
].map((m) => m[1]);

describe("Node runtime pins", () => {
  test("every workflow node-version is a single Node 24.x value", () => {
    expect(workflowVersions.length).toBeGreaterThan(0);
    for (const v of workflowVersions) expect(v).toMatch(/^24\.\d+\.\d+$/);
    expect(new Set(workflowVersions).size).toBe(1);
  });

  test("Dockerfile NODE_VERSION is 24.x and equals the workflow pin", () => {
    const m = read("Dockerfile").match(/^ARG NODE_VERSION=(\S+)/m);
    expect(m).not.toBeNull();
    expect(m![1]).toMatch(/^24\.\d+\.\d+$/);
    expect(m![1]).toBe(workflowVersions[0]);
  });

  test("@types/node major matches the runtime major", () => {
    const pkg = JSON.parse(read("package.json"));
    const [major, minor, patch] = pkg.devDependencies["@types/node"]
      .replace("^", "")
      .split(".")
      .map(Number);
    expect(major).toBe(24);
    expect(minor > 19 || (minor === 19 && patch >= 4)).toBe(true);
  });
});
