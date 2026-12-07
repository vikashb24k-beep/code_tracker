import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Pencil, Save, X } from 'lucide-react';
import {
  DIFFICULTY_STYLES,
  EMPTY_NOTES,
  STATUS_STYLES,
} from '../constants/dsaData';

export function NotesModal({
  question,
  onClose,
  onSaveNotes,
  onToggleStatus,
  onEditQuestion,
}) {
  const [draft, setDraft] = useState({ ...EMPTY_NOTES });
  const [saveState, setSaveState] = useState('saved'); // 'saved' | 'unsaved'
  const timerRef = useRef(null);
  const latestDraftRef = useRef(draft);
  const questionIdRef = useRef(question?.id);

  useEffect(() => {
    if (!question) return;
    const initial = { ...EMPTY_NOTES, ...(question.notes || {}) };
    setDraft(initial);
    latestDraftRef.current = initial;
    questionIdRef.current = question.id;
    setSaveState('saved');

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [question?.id]);

  const saveStateRef = useRef(saveState);
  saveStateRef.current = saveState;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const onSaveNotesRef = useRef(onSaveNotes);
  onSaveNotesRef.current = onSaveNotes;

  useEffect(() => {
    if (!question) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (saveStateRef.current === 'unsaved' && questionIdRef.current) {
          onSaveNotesRef.current(questionIdRef.current, latestDraftRef.current, false);
        }
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question?.id]);

  if (!question) return null;

  const handleFieldChange = (field, value) => {
    const nextDraft = { ...draft, [field]: value };
    setDraft(nextDraft);
    latestDraftRef.current = nextDraft;
    setSaveState('unsaved');

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onSaveNotes(question.id, latestDraftRef.current, false);
      setSaveState('saved');
    }, 450);
  };

  const handleManualSave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    onSaveNotes(question.id, latestDraftRef.current, true);
    setSaveState('saved');
  };

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (saveState === 'unsaved' && questionIdRef.current) {
      onSaveNotes(questionIdRef.current, latestDraftRef.current, false);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-zinc-800 bg-[#141417] shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-5 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                #{question.number}
              </span>
              <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[11px] text-zinc-300">
                {question.topic}
              </span>
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
              >
                {question.difficulty}
              </span>
              <button
                type="button"
                onClick={() => onToggleStatus(question.id)}
                title="Click to cycle status"
                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${STATUS_STYLES[question.status]}`}
              >
                {question.status}
              </button>
            </div>

            <div className="mt-1.5 flex items-center gap-2">
              <h2 className="truncate text-base font-semibold text-zinc-100">
                {question.title}
              </h2>
              {question.url && (
                <a
                  href={question.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[11px] text-zinc-300 hover:border-zinc-700 hover:text-zinc-100"
                >
                  LeetCode
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const updatedQuestion = { ...question, notes: latestDraftRef.current };
                handleClose();
                onEditQuestion(updatedQuestion);
              }}
              title="Edit question details"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-amber-500/40 hover:bg-zinc-800 hover:text-amber-300"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close notes"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Notes Editor Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Approach & Intuition
            </label>
            <textarea
              rows={3}
              value={draft.approach}
              onChange={(e) => handleFieldChange('approach', e.target.value)}
              placeholder="What is the core idea or pattern? (e.g., Two pointers, monotonic stack, DP state)"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Algorithm
            </label>
            <textarea
              rows={4}
              value={draft.algorithm}
              onChange={(e) => handleFieldChange('algorithm', e.target.value)}
              placeholder="Write out the step-by-step algorithm or pseudocode..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Time Complexity
              </label>
              <input
                type="text"
                value={draft.timeComplexity}
                onChange={(e) =>
                  handleFieldChange('timeComplexity', e.target.value)
                }
                placeholder="e.g. O(n log n)"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Space Complexity
              </label>
              <input
                type="text"
                value={draft.spaceComplexity}
                onChange={(e) =>
                  handleFieldChange('spaceComplexity', e.target.value)
                }
                placeholder="e.g. O(n)"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Mistakes & Edge Cases
            </label>
            <textarea
              rows={3}
              value={draft.mistakes}
              onChange={(e) => handleFieldChange('mistakes', e.target.value)}
              placeholder="Edge cases, off-by-one bugs, or mistakes to remember for revision..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-800 px-5 py-3.5">
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            {saveState === 'saved' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Notes saved to LocalStorage
              </>
            ) : (
              'Saving changes...'
            )}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleManualSave}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/20 px-3.5 py-2 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/30"
            >
              <Save className="h-3.5 w-3.5" />
              Save Notes
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
