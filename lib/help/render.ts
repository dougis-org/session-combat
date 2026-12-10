import { toString as hastToString } from "hast-util-to-string";
import type { Element, Root as HastRoot } from "hast";
import type { Root as MdastRoot, PhrasingContent } from "mdast";
import rehypeSanitize, { type Options } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

export interface HelpHeading {
  id: string;
  text: string;
  depth: number;
}

export interface RenderedHelp {
  html: string;
  headings: HelpHeading[];
}

/** Restrictive allowlist: no script/style/iframe/img, no on* attributes. */
export const helpSanitizeSchema: Options = {
  tagNames: [
    "p", "br", "hr", "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li", "blockquote", "a", "strong", "em", "del",
    "code", "pre", "kbd",
    "table", "thead", "tbody", "tr", "th", "td",
  ],
  attributes: {
    a: ["href"],
    th: ["align"],
    td: ["align"],
  },
  protocols: { href: ["https", "mailto"] },
  strip: ["script", "style"],
  clobber: [],
  clobberPrefix: "",
};

const CALLOUT_RE = /^\[!(NOTE|WARNING|TIP)\][ \t]*\r?\n?/i;

/** Turn `<kbd>x</kbd>` inline html triples into elements (other raw html is dropped). */
function remarkKbd() {
  return (tree: MdastRoot) => {
    visit(tree, (node) => {
      const parent = node as unknown as { children?: PhrasingContent[] };
      const kids = parent.children;
      if (!kids) return;
      for (let i = 0; i < kids.length; i++) {
        const open = kids[i];
        if (open.type !== "html" || open.value.trim().toLowerCase() !== "<kbd>") continue;
        const close = kids.findIndex(
          (k, j) => j > i && k.type === "html" && k.value.trim().toLowerCase() === "</kbd>",
        );
        if (close === -1) continue;
        const inner = kids.slice(i + 1, close);
        const wrapped: PhrasingContent = {
          type: "emphasis",
          children: inner,
          data: { hName: "kbd" },
        };
        kids.splice(i, close - i + 1, wrapped);
      }
    });
  };
}

function slugify(text: string): string {
  const s = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return s || "section";
}

/**
 * Internal links must live under /help/ after normalization: reject dot and
 * encoded-dot segments, backslashes and anything that resolves outside /help/.
 */
function isSafeHelpPath(href: string): boolean {
  if (!href.startsWith("/help/") || href.includes("\\")) return false;
  let decoded: string;
  try {
    decoded = decodeURIComponent(href);
  } catch {
    return false;
  }
  if (decoded.includes("\\")) return false;
  const pathname = decoded.split(/[?#]/, 1)[0];
  if (pathname.split("/").some((seg) => seg === "." || seg === "..")) {
    return false;
  }
  const resolved = new URL(href, "https://help.invalid").pathname;
  return resolved.startsWith("/help/");
}

/** Runs after sanitize: heading ids, callout asides, and href policy. */
function rehypeHelp() {
  return (tree: HastRoot, file: { data: Record<string, unknown> }) => {
    const headings: HelpHeading[] = [];
    const used = new Map<string, number>();
    const assigned = new Set<string>();

    visit(tree, "element", (node: Element, index, parent) => {
      if (/^h[1-6]$/.test(node.tagName)) {
        const text = hastToString(node);
        const base = slugify(text);
        let n = used.get(base) ?? 0;
        let id = n === 0 ? base : `${base}-${n}`;
        while (assigned.has(id)) {
          n += 1;
          id = `${base}-${n}`;
        }
        used.set(base, n + 1);
        assigned.add(id);
        node.properties = { ...node.properties, id };
        headings.push({ id, text, depth: Number(node.tagName[1]) });
      }

      if (node.tagName === "a") {
        const href = node.properties?.href;
        if (typeof href === "string") {
          const lower = href.toLowerCase();
          const isHttps = lower.startsWith("https:");
          const ok =
            isSafeHelpPath(href) ||
            href.startsWith("#") ||
            isHttps ||
            lower.startsWith("mailto:");
          if (!ok) {
            delete node.properties.href;
          } else if (isHttps) {
            node.properties.rel = ["noopener", "noreferrer"];
          }
        }
      }

      if (node.tagName === "blockquote" && parent && index !== undefined) {
        const firstP = node.children.find(
          (c): c is Element => c.type === "element" && c.tagName === "p",
        );
        const firstText = firstP?.children[0];
        if (firstText?.type === "text") {
          const m = CALLOUT_RE.exec(firstText.value);
          if (m) {
            firstText.value = firstText.value.slice(m[0].length);
            if (!firstText.value) firstP!.children.shift();
            node.tagName = "aside";
            node.properties = {
              className: ["help-callout", `help-callout-${m[1].toLowerCase()}`],
            };
          }
        }
      }
    });

    file.data.headings = headings;
  };
}

export function renderHelpMarkdown(markdown: string): RenderedHelp {
  const file = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkKbd)
    .use(remarkRehype)
    .use(rehypeSanitize, helpSanitizeSchema)
    .use(rehypeHelp)
    .use(rehypeStringify)
    .processSync(markdown);
  return {
    html: String(file),
    headings: (file.data.headings as HelpHeading[] | undefined) ?? [],
  };
}
