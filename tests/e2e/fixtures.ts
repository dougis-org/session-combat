import { test as base, expect } from "@bgotink/playwright-coverage";

export { expect };

export const test = base.extend({
  context: async ({ context }, provideContext) => {
    await context.addInitScript(() => {
      const selector = "nextjs-portal";
      const styledRoots = new WeakSet<ShadowRoot>();

      function hideIdleBadge(portal: Element) {
        const root = portal.shadowRoot;
        if (!root || styledRoots.has(root)) return;

        const style = new CSSStyleSheet();
        style.replaceSync(`
          [data-next-badge-root]:not(:has([data-issues-group], [data-collapsed-count])) {
            display: none !important;
          }
        `);
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, style];
        styledRoots.add(root);
      }

      new MutationObserver((mutations) => {
        for (const { addedNodes } of mutations) {
          for (const node of addedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(selector)) hideIdleBadge(node);
            node.querySelectorAll(selector).forEach(hideIdleBadge);
          }
        }
      }).observe(document, { childList: true, subtree: true });
    });
    await provideContext(context);
  },
});
