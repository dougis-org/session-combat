'use client';

import React from 'react';
import { Dialog } from 'radix-ui';
import { X } from 'lucide-react';
import { useHelp } from './helpContext';

/**
 * Slide-over shell: focus trap, aria-modal, Escape and focus restore.
 * Guide, search, reader, shortcuts and footer content is added in the stacked
 * follow-up PR for #902.
 */
export function HelpDrawer() {
  const { isOpen, closeHelp, restoreFocus } = useHelp();
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) closeHelp(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content
          aria-modal="true"
          aria-describedby={undefined}
          onEscapeKeyDown={(event) => {
            // Prevent the bubbling CampaignChat dock Escape handler from also firing.
            event.preventDefault();
            closeHelp();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-gray-700 bg-gray-900 text-white shadow-xl sm:w-[420px]"
        >
          <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
            <Dialog.Title className="text-lg font-semibold">Help</Dialog.Title>
            <Dialog.Close
              aria-label="Close help"
              className="rounded p-1 text-gray-400 hover:text-white"
            >
              <X aria-hidden="true" size={18} />
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
