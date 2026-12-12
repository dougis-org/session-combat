'use client';

import React, { useRef, useState } from 'react';
import { Popover } from 'radix-ui';
import { HELP_TIPS, type HelpAnchorId, type HelpTopicId } from '@/lib/help/topics';
import { useOptionalHelp } from './helpContext';
import { useHelpHints } from './useHelpHints';

interface TipCopy {
  title: string;
  summary: string;
  anchors: Record<string, { title: string; tip: string }>;
}

export interface HelpTipProps<T extends HelpTopicId> {
  topicId: T;
  anchor?: HelpAnchorId<T>;
  /** When set, the tip can be dismissed and stays hidden once its id is dismissed. */
  tipId?: string;
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** The nearest tabbable control after `el` in document order, else the one before it. */
function neighbourControl(el: HTMLElement | null): HTMLElement | null {
  if (!el) return null;
  const all = Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (node) => !node.closest('[data-radix-popper-content-wrapper]'),
  );
  const at = all.indexOf(el);
  return all[at + 1] ?? all[at - 1] ?? null;
}

const actionClass =
  'rounded px-2 py-1 text-xs text-blue-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

/**
 * Terse, keyboard-accessible hint whose copy comes from the build-time help registry
 * (no network). Renders nothing until preferences are ready, when inline hints are off,
 * or once `tipId` has been dismissed.
 */
export function HelpTip<T extends HelpTopicId>({ topicId, anchor, tipId }: HelpTipProps<T>) {
  const { ready, showInlineHints, isDismissed, dismissTip } = useHelpHints();
  const help = useOptionalHelp();
  const [open, setOpen] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dismissingRef = useRef(false);

  if (!help || !ready || !showInlineHints || (tipId !== undefined && isDismissed(tipId))) return null;

  const copy: TipCopy = HELP_TIPS[topicId];
  const entry = anchor === undefined ? undefined : copy.anchors[anchor];
  const label = entry?.title ?? copy.title;
  const body = entry?.tip ?? copy.summary;

  const readMore = () => {
    // Put focus back on the trigger first so the drawer restores it there when it closes.
    triggerRef.current?.focus();
    setOpen(false);
    help.openHelp(topicId, anchor);
  };

  const dismiss = () => {
    if (tipId === undefined) return;
    // The trigger unmounts once dismissed; hand focus to a surviving control first.
    dismissingRef.current = true;
    neighbourControl(triggerRef.current)?.focus();
    setOpen(false);
    dismissTip(tipId);
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        // Inside a modal dialog, render the popover within it so assistive tech can reach it.
        if (next) {
          setPortalContainer(triggerRef.current?.closest<HTMLElement>('[aria-modal="true"]') ?? null);
        }
        setOpen(next);
      }}
    >
      <Popover.Trigger
        ref={triggerRef}
        type="button"
        aria-label={`Help: ${label}`}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-gray-600 text-xs text-gray-400 hover:border-gray-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        ?
      </Popover.Trigger>
      <Popover.Portal container={portalContainer}>
        <Popover.Content
          sideOffset={6}
          onCloseAutoFocus={(event) => {
            if (dismissingRef.current) event.preventDefault();
          }}
          className="z-50 max-w-xs rounded-md border border-gray-700 bg-gray-950 p-3 text-sm text-gray-300 shadow-lg"
        >
          <p>{body}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={readMore} className={actionClass}>
              Read more
            </button>
            {tipId !== undefined && (
              <button type="button" onClick={dismiss} className={actionClass}>
                Dismiss tip
              </button>
            )}
          </div>
          <Popover.Arrow className="fill-gray-700" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
