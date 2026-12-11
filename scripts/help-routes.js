// Derives the help article routes that must be prerendered: only articles
// with at least one non-admin role are public (mirrors lib/help/navigation isPublic).
const fs = require("fs");
const matter = require("gray-matter");

function isPublicRoles(roles) {
  return Array.isArray(roles) && roles.some((r) => r !== "admin");
}

function expectedHelpRoutes(files, readFile = (f) => fs.readFileSync(f, "utf8")) {
  return files
    .filter((f) => isPublicRoles(matter(readFile(f)).data.roles))
    .map((f) => "/" + f.replace(/^content\//, "").replace(/\.md$/, ""));
}

module.exports = { isPublicRoles, expectedHelpRoutes };
