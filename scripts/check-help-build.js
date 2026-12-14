// Post-build check for the public help center (run after `npm run build`).
// 1. Every public (non-admin-only) help article is prerendered (listed in .next/prerender-manifest.json).
// 2. No Markdown parser code leaks into client chunks.
const { execFileSync } = require("child_process");

const { expectedHelpRoutes } = require("./help-routes");

const manifest = require("../.next/prerender-manifest.json");
const routes = Object.keys(manifest.routes || {});

const articleFiles = execFileSync(
  "find",
  ["content/help", "-name", "*.md", "-not", "-path", "*/node_modules/*"],
  { encoding: "utf8" },
)
  .split("\n")
  .filter(Boolean);

const errors = [];

const expected = expectedHelpRoutes(articleFiles);
const missing = expected.filter((r) => !routes.includes(r));
if (expected.length === 0) errors.push("no help articles found under content/help");
if (missing.length > 0) {
  errors.push(`articles not prerendered: ${missing.join(", ")}`);
}

let leaked = "";
try {
  leaked = execFileSync(
    "grep",
    ["-rlE", "gray-matter|remark-parse|remark-rehype|rehype-sanitize", ".next/static/chunks"],
    { encoding: "utf8" },
  ).trim();
} catch (err) {
  // grep exits 1 when nothing matches, which is the passing case.
  if (err.status !== 1) throw err;
}
if (leaked) errors.push(`markdown parser found in client chunks:\n${leaked}`);

if (errors.length > 0) {
  console.error("help build check FAILED\n" + errors.join("\n"));
  process.exit(1);
}
console.log(`help build check OK (${expected.length} articles prerendered, no parser in client chunks)`);
