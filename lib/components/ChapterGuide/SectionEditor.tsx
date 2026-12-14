'use client';

import { useEffect, useRef, useState } from 'react';
import { CHAPTER_SECTION_KINDS, type ChapterSectionKind } from '@/lib/types';
import { CHAPTER_SECTION_LIMITS } from '@/lib/utils/campaignGuide';

export interface SectionDraft {
  kind: ChapterSectionKind;
  title: string | undefined;
  text: string;
}

interface SectionEditorProps {
  initial?: { kind: ChapterSectionKind; title?: string; text: string };
  /** Hide the kind select (sections with an image keep their kind). */
  lockKind?: boolean;
  /** Use a monospace textarea so ASCII-art spacing stays editable. */
  monospace?: boolean;
  /** Disables all controls, e.g. while a save is in flight. */
  disabled?: boolean;
  /** Resolves to an error message to show (editor stays open), or null/undefined on success. */
  onSave: (draft: SectionDraft) => Promise<string | null | undefined | void>;
  onCancel: () => void;
}

const KIND_LABELS: Record<ChapterSectionKind, string> = {
  'read-aloud': 'Read aloud',
  handout: 'Handout',
  'dm-notes': 'DM notes',
};

const { titleMaxLength, textMaxLength } = CHAPTER_SECTION_LIMITS;

function validate(title: string, text: string): string | null {
  if (text.trim().length === 0) return 'Text is required.';
  if (title.length > titleMaxLength) return `Title must be at most ${titleMaxLength} characters.`;
  if (text.length > textMaxLength) return `Text must be at most ${textMaxLength} characters.`;
  return null;
}

const FIELD_CLASS =
  'w-full bg-gray-900 border border-gray-600 text-white text-sm rounded px-3 py-1.5 disabled:opacity-50';

export function SectionEditor({
  initial,
  lockKind = false,
  monospace = false,
  disabled = false,
  onSave,
  onCancel,
}: SectionEditorProps) {
  const [kind, setKind] = useState<ChapterSectionKind>(initial?.kind ?? 'dm-notes');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [text, setText] = useState(initial?.text ?? '');
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Move focus into the editor when it opens.
  useEffect(() => {
    containerRef.current?.querySelector<HTMLElement>('select, input, textarea')?.focus();
  }, []);

  async function handleSave() {
    const problem = validate(title, text);
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    const serverError = await onSave({ kind, title: title.trim() ? title : undefined, text });
    if (serverError) setError(serverError);
  }

  return (
    <div ref={containerRef} data-testid="section-editor" className="rounded-lg p-4 space-y-3 border border-blue-700 bg-gray-800/80">
      {!lockKind && (
        <label className="block text-xs text-gray-300 space-y-1">
          <span>Kind</span>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as ChapterSectionKind)}
            disabled={disabled}
            className={FIELD_CLASS}
          >
            {CHAPTER_SECTION_KINDS.map((k) => (
              <option key={k} value={k}>{KIND_LABELS[k]}</option>
            ))}
          </select>
        </label>
      )}
      <label className="block text-xs text-gray-300 space-y-1">
        <span>Title</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={disabled}
          className={FIELD_CLASS}
        />
      </label>
      <label className="block text-xs text-gray-300 space-y-1">
        <span>Text</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          rows={8}
          className={`${FIELD_CLASS}${monospace ? ' font-mono whitespace-pre' : ''}`}
        />
      </label>
      {error && <p className="text-xs text-red-400" role="alert">{error}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={disabled}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-medium px-3 py-1.5 rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={disabled}
          className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white text-xs px-3 py-1.5 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
