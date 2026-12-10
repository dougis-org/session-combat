import fs from "fs";
import os from "os";
import path from "path";

export interface FixtureMeta {
  slug: string;
  title?: string;
  summary?: string;
  roles?: string[];
  kind?: string;
  order?: number;
  [key: string]: unknown;
}

const yamlValue = (v: unknown): string => JSON.stringify(v);

export function articleSource(meta: FixtureMeta, body = "Body text.\n"): string {
  const full: Record<string, unknown> = {
    title: "Fixture Title",
    summary: "A fixture summary long enough.",
    roles: ["shared"],
    kind: "reference",
    order: 0,
    ...meta,
  };
  const lines = Object.entries(full).map(([k, v]) => `${k}: ${yamlValue(v)}`);
  return `---\n${lines.join("\n")}\n---\n${body}`;
}

export function makeContentRoot(
  files: Record<string, string>,
): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "help-content-"));
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(root, rel);
    // nosemgrep: detect-non-literal-fs-filename -- test fixture writes under a fresh mkdtemp directory; rel is a literal in the test
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    // nosemgrep: detect-non-literal-fs-filename -- test fixture writes under a fresh mkdtemp directory; rel is a literal in the test
    fs.writeFileSync(abs, content);
  }
  return root;
}
