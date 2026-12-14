/** @jest-environment node */
const { expectedHelpRoutes } = require("../../../scripts/help-routes");

const src: Record<string, string[]> = {
  "content/help/dm/a.md": ["dm"],
  "content/help/shared/b.md": ["shared", "admin"],
  "content/help/admin/secret.md": ["admin"],
};

describe("expectedHelpRoutes", () => {
  it("excludes admin-only articles and keeps public ones", () => {
    const routes = expectedHelpRoutes(Object.keys(src), (f: string) => ({ data: { roles: src[f] } }));
    expect(routes).toEqual(["/help/dm/a", "/help/shared/b"]);
    expect(routes).not.toContain("/help/admin/secret");
  });
});
