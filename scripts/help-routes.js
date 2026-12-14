// Derives the help article routes that must be prerendered: only articles
// with at least one non-admin role are public (mirrors lib/help/navigation isPublic).
const matter = require("gray-matter");

function isPublicRoles(roles) {
  return Array.isArray(roles) && roles.some((r) => r !== "admin");
}

// `readMatter` defaults to gray-matter's own file reader; tests inject a fake.
function expectedHelpRoutes(files, readMatter = (f) => matter.read(f)) {
  return files
    .filter((f) => isPublicRoles(readMatter(f).data.roles))
    .map((f) => "/" + f.replace(/^content\//, "").replace(/\.md$/, ""));
}

module.exports = { isPublicRoles, expectedHelpRoutes };
