'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export interface UnsavedChangesGuardOptions {
  onBlockedNavigation: (proceed: () => void) => void;
}

/**
 * Guards against accidental navigation while there are unsaved changes by:
 * 1. Registering a `beforeunload` prompt for tab close / reload / external nav.
 * 2. Intercepting primary same-origin `<a href>` clicks in capture phase so the
 *    caller can show a confirmation dialog and invoke `proceed()` to navigate.
 */
export function useUnsavedChangesGuard(
  dirty: boolean,
  options: UnsavedChangesGuardOptions,
): void {
  const router = useRouter();
  const routerRef = useRef(router);
  const onBlockedRef = useRef(options.onBlockedNavigation);

  useEffect(() => {
    routerRef.current = router;
    onBlockedRef.current = options.onBlockedNavigation;
  }, [router, options.onBlockedNavigation]);

  useEffect(() => {
    if (!dirty) return;

    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = '';
    }

    function handleClick(e: MouseEvent) {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash !== ''
      ) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      const nextHref = `${url.pathname}${url.search}${url.hash}`;
      onBlockedRef.current(() => routerRef.current.push(nextHref));
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('click', handleClick, true);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('click', handleClick, true);
    };
  }, [dirty]);
}
