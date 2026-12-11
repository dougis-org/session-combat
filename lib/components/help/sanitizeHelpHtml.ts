/**
 * Client-side defense-in-depth sanitizer for help article HTML. Mirrors the
 * server allowlist in lib/help/render.ts (helpSanitizeSchema + rehypeHelp
 * output) without importing unified on the client.
 */
const ALLOWED_TAGS = new Set([
  'p', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'blockquote', 'aside', 'a', 'strong', 'em', 'del',
  'code', 'pre', 'kbd', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);
const DROP_WITH_CONTENT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'noscript']);
const GLOBAL_ATTRS = new Set(['id']);
const TAG_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'rel']),
  th: new Set(['align']),
  td: new Set(['align']),
  aside: new Set(['class']),
};
const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const CLASS_PATTERN = /^help-callout(?: help-callout-(?:note|warning|tip))?$/;
const ALIGN_VALUES = new Set(['left', 'right', 'center']);

function isSafeHref(href: string): boolean {
  const value = href.trim();
  if (value.startsWith('#')) return true;
  if (/^\/help\/[^\\]*$/.test(value)) return !value.split(/[?#]/, 1)[0].split('/').some((s) => s === '.' || s === '..');
  return /^(https:|mailto:)/i.test(value);
}

function cleanAttributes(el: Element): void {
  const tag = el.tagName.toLowerCase();
  for (const attr of Array.from(el.attributes)) {
    const name = attr.name.toLowerCase();
    const value = attr.value;
    let keep = false;
    if (GLOBAL_ATTRS.has(name)) keep = ID_PATTERN.test(value);
    else if (TAG_ATTRS[tag]?.has(name)) {
      if (name === 'href') keep = isSafeHref(value);
      else if (name === 'rel') keep = /^(noopener|noreferrer)( (noopener|noreferrer))?$/.test(value);
      else if (name === 'class') keep = CLASS_PATTERN.test(value);
      else if (name === 'align') keep = ALIGN_VALUES.has(value);
    }
    if (!keep) el.removeAttribute(attr.name);
  }
  if (tag === 'a' && el.getAttribute('href')?.toLowerCase().startsWith('https:')) {
    el.setAttribute('rel', 'noopener noreferrer');
  }
}

function cleanNode(node: Node): void {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) continue;
    if (child.nodeType !== Node.ELEMENT_NODE) {
      node.removeChild(child);
      continue;
    }
    const el = child as Element;
    const tag = el.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag)) {
      node.removeChild(el);
      continue;
    }
    cleanNode(el);
    if (!ALLOWED_TAGS.has(tag)) {
      // Unwrap unknown elements, keeping their (already cleaned) children.
      while (el.firstChild) node.insertBefore(el.firstChild, el);
      node.removeChild(el);
      continue;
    }
    cleanAttributes(el);
  }
}

/** Returns allowlisted markup; returns an empty string when no DOM is available. */
export function sanitizeHelpHtml(html: string): string {
  if (typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  cleanNode(doc.body);
  return doc.body.innerHTML;
}
