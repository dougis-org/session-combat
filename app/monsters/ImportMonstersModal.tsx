'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { HelpTip } from '@/lib/components/help/HelpTip';
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips';
import type { ValidationError } from '@/lib/validation/monsterUpload';
import {
  DoneStage,
  IdleStage,
  ImportError,
  PreviewStage,
  toErrorLines,
  type ImportResult,
  type ImportScope,
} from './importModalStages';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

type Stage = 'idle' | 'validating' | 'preview' | 'confirming' | 'done' | 'error';

export interface ImportMonstersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImported: () => void;
}

function normalizeMonsterList(parsed: unknown): unknown[] | null {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === 'object') {
    const maybe = (parsed as { monsters?: unknown }).monsters;
    if (Array.isArray(maybe)) return maybe;
  }
  return null;
}

export function ImportMonstersModal({
  isOpen,
  onClose,
  onImported,
}: ImportMonstersModalProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [errors, setErrors] = useState<string[]>([]);
  const [monsters, setMonsters] = useState<unknown[]>([]);
  const [names, setNames] = useState<string[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [scope, setScope] = useState<ImportScope>('personal');
  const [result, setResult] = useState<ImportResult | null>(null);
  const insertedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    // A request is in flight — closing now would discard its result with no
    // way to reconcile the library afterward. Let the request settle first.
    if (stage === 'validating' || stage === 'confirming') return;
    if (insertedRef.current) onImported();
    onClose();
  }, [stage, onClose, onImported]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const fail = (messages: string[]) => {
    setErrors(messages);
    setStage('error');
  };

  const onFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset immediately so re-selecting the same filename (after fixing the
    // file and retrying) still fires a change event.
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      fail(['File is too large. The maximum import size is 5 MB.']);
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      fail(['That file is not valid JSON.']);
      return;
    }

    const list = normalizeMonsterList(parsed);
    if (!list) {
      fail(['The file must be a JSON array of monsters, or a { "monsters": [...] } object.']);
      return;
    }

    setStage('validating');
    setErrors([]);

    let res: Response;
    try {
      res = await fetch('/api/monsters/upload/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ monsters: list }),
      });
    } catch (err) {
      console.error('ImportMonstersModal: validate request failed', err);
      fail(['Could not reach the server to validate the file.']);
      return;
    }

    let data: Record<string, unknown>;
    try {
      data = await res.json();
    } catch (err) {
      console.error('ImportMonstersModal: validate response was not JSON', err);
      fail(['The server returned an unexpected response. Please try again.']);
      return;
    }

    setIsAdmin(data.isAdmin === true);
    if (!res.ok || data.valid !== true) {
      fail(
        Array.isArray(data.errors) && data.errors.length > 0
          ? toErrorLines(data.errors as ValidationError[])
          : [String(data.error ?? 'Validation failed.')],
      );
      return;
    }
    setMonsters(list);
    setNames((data.names as string[] | undefined) ?? []);
    setStage('preview');
  };

  const confirmImport = async () => {
    setStage('confirming');
    setErrors([]);

    let res: Response;
    try {
      res = await fetch('/api/monsters/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ monsters, scope }),
      });
    } catch (err) {
      console.error('ImportMonstersModal: ingest request failed', err);
      fail(['Could not reach the server to complete the import.']);
      return;
    }

    let data: Record<string, unknown>;
    try {
      data = await res.json();
    } catch (err) {
      console.error('ImportMonstersModal: ingest response was not JSON', err);
      fail(['The server returned an unexpected response. Please try again.']);
      return;
    }

    if (res.ok) {
      const imported: ImportResult = {
        inserted: (data.inserted as string[] | undefined) ?? [],
        skippedDuplicates: (data.skippedDuplicates as string[] | undefined) ?? [],
        reverted: false,
      };
      setResult(imported);
      if (imported.inserted.length > 0) insertedRef.current = true;
      setStage('done');
      return;
    }

    if (data.reverted) {
      const orphaned = Array.isArray(data.orphanedMonsterIds)
        ? (data.orphanedMonsterIds as string[])
        : [];
      const cleanupNote =
        orphaned.length > 0
          ? ` ${orphaned.length} monster${orphaned.length === 1 ? '' : 's'} may need manual cleanup (ids: ${orphaned.join(', ')}).`
          : ' Some monsters may need manual cleanup.';
      fail([`The import failed and was rolled back. No monsters were added.${cleanupNote}`]);
    } else {
      fail(
        Array.isArray(data.errors) && data.errors.length > 0
          ? toErrorLines(data.errors as ValidationError[])
          : [String(data.error ?? 'The import failed.')],
      );
    }
  };

  const showIdle = stage === 'idle' || stage === 'validating' || stage === 'error';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center overflow-y-auto py-8"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Import monsters"
        className="max-w-2xl w-full mx-4 bg-gray-800 text-white rounded-lg p-6 outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">Import Monster(s)</h2>
            <HelpTip {...DM_HELP_TIPS.monstersJsonLairLegendary} />
          </div>
          <button
            onClick={handleClose}
            aria-label="Close dialog"
            className="text-gray-400 hover:text-white text-xl px-2"
          >
            ×
          </button>
        </div>

        <ImportError messages={errors} />

        {showIdle && (
          <IdleStage
            validating={stage === 'validating'}
            onFileSelected={onFileSelected}
          />
        )}

        {stage === 'preview' && (
          <PreviewStage
            names={names}
            isAdmin={isAdmin}
            scope={scope}
            onScopeChange={setScope}
            onConfirm={confirmImport}
            onCancel={handleClose}
          />
        )}

        {stage === 'confirming' && <p className="text-gray-300">Importing…</p>}

        {stage === 'done' && result && (
          <DoneStage result={result} onClose={handleClose} />
        )}
      </div>
    </div>
  );
}
