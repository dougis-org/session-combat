/** @jest-environment node */
const { expectedHelpRoutes } = require("../../../scripts/help-routes");

const src: Record<string, string> = {
  "content/help/dm/a.md": '---\nroles: ["dm"]\n---\nbody',
  "content/help/shared/b.md": '---\nroles: ["shared", "admin"]\n---\nbody',
  "content/help/admin/secret.md": '---\nroles: ["admin"]\n---\nbody',
};

describe("expectedHelpRoutes", () => {
  it("excludes admin-only articles and keeps public ones", () => {
    const routes = expectedHelpRoutes(Object.keys(src), (f: string) => src[f]);
    expect(routes).toEqual(["/help/dm/a", "/help/shared/b"]);
    expect(routes).not.toContain("/help/admin/secret");
  });
});
