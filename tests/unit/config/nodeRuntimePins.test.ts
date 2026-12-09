import * as fs from "fs";
import * as path from "path";

const workflow = fs.readFileSync(
  path.resolve(__dirname, "../../../.github/workflows/build-test.yml"),
  "utf8",
);
const dockerfile = fs.readFileSync(path.resolve(__dirname, "../../../Dockerfile"), "utf8");
const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../../../package.json"), "utf8"),
);

const workflowVersions = [...workflow.matchAll(/node-version:\s*['"]?([^'"\s]+)['"]?/g)].map(
  (m) => m[1],
);

describe("Node runtime pins", () => {
  test("every workflow node-version is a single Node 24.x value", () => {
    expect(workflowVersions.length).toBeGreaterThan(0);
    for (const v of workflowVersions) expect(v).toMatch(/^24\.\d+\.\d+$/);
    expect(new Set(workflowVersions).size).toBe(1);
  });

  test("Dockerfile NODE_VERSION is 24.x and equals the workflow pin", () => {
    const m = dockerfile.match(/^ARG NODE_VERSION=(\S+)/m);
    expect(m).not.toBeNull();
    expect(m![1]).toMatch(/^24\.\d+\.\d+$/);
    expect(m![1]).toBe(workflowVersions[0]);
  });

  test("@types/node is ^24.19.4 or later 24.x", () => {
    const [major, minor, patch] = pkg.devDependencies["@types/node"]
      .replace("^", "")
      .split(".")
      .map(Number);
    expect(major).toBe(24);
    expect(minor > 19 || (minor === 19 && patch >= 4)).toBe(true);
  });
});
