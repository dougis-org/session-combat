export interface ShortcutEntry {
  keys: string;
  action: string;
}

export interface ShortcutGroup {
  title: string;
  entries: ShortcutEntry[];
}

/** Static shortcut reference shown on the drawer's Shortcuts tab. */
export const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    title: 'Global',
    entries: [
      { keys: '?', action: 'Open help' },
      { keys: 'Esc', action: 'Close help or the top dialog' },
    ],
  },
  {
    title: 'Combat',
    entries: [
      { keys: 'Enter', action: 'Damage' },
      { keys: 'Shift+Enter', action: 'Heal' },
    ],
  },
  {
    title: 'Chat',
    entries: [
      { keys: 'Enter', action: 'Send message' },
      { keys: 'Shift+Enter', action: 'New line' },
      { keys: 'Esc', action: 'Collapse the chat dock' },
    ],
  },
];

const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/** True when the event target is, or sits inside, a text-entry control. */
export function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(EDITABLE_SELECTOR) !== null;
}

/** Another modal dialog (not the help drawer) currently holds the screen. */
export function isOtherModalOpen(): boolean {
  return document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
}
